import socket
import time
import json
import requests
import folium
from datetime import datetime
import os
import sys
from typing import List, Dict


class Traceroute:
    def __init__(self, max_hops: int = 25, timeout: float = 1.5, retries: int = 2):
        # Setari initiale pentru traceroute
        self.max_hops = max_hops  # Numar maxim de hopuri
        self.timeout = timeout  # Timp de asteptare raspuns
        self.retries = retries  # Incercari pe fiecare hop

        # Socket pentru trimis pachete UDP
        self.udp_send_sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, proto=socket.IPPROTO_UDP)
        self.udp_send_sock.settimeout(timeout)

        # Socket pentru primit raspunsuri ICMP
        self.icmp_recv_socket = socket.socket(socket.AF_INET, socket.SOCK_RAW, socket.IPPROTO_ICMP)
        self.icmp_recv_socket.settimeout(timeout)

    def is_private_ip(self, ip: str) -> bool:
        # Verifica daca IP-ul este privat (adresa locala)
        priv_ranges = [
            ('10.0.0.0', '10.255.255.255'),
            ('172.16.0.0', '172.31.255.255'),
            ('192.168.0.0', '192.168.255.255')
        ]
        ip_num = int.from_bytes(socket.inet_aton(ip), byteorder='big')
        for start, end in priv_ranges:
            start_num = int.from_bytes(socket.inet_aton(start), byteorder='big')
            end_num = int.from_bytes(socket.inet_aton(end), byteorder='big')
            if start_num <= ip_num <= end_num:
                return True
        return False

    def get_geolocation(self, ip: str) -> Dict:
        # Obtine informatii geografice pentru IP
        if self.is_private_ip(ip):
            return {'ip': ip, 'country': 'Private', 'regionName': 'Private', 'city': 'Private'}

        try:
            response = requests.get(
                f'http://ip-api.com/json/{ip}?fields=status,country,regionName,city,lat,lon',
                timeout=2)
            if response.status_code == 200 and response.json().get('status') == 'success':
                return response.json()
        except:
            pass
        return {'ip': ip, 'country': 'Unknown', 'regionName': 'Unknown', 'city': 'Unknown'}

    def trace(self, target: str, port: int = 33434) -> List[Dict]:
        # Executa traceroute catre target
        try:
            target_ip = socket.gethostbyname(target)
        except socket.gaierror:
            print(f"[X] Cannot resolve {target}")
            return []

        print(f"\nTracing route to {target} [{target_ip}] (max {self.max_hops} hops)")
        hops = []

        for ttl in range(1, self.max_hops + 1):
            self.udp_send_sock.setsockopt(socket.IPPROTO_IP, socket.IP_TTL, ttl)

            for attempt in range(self.retries):
                try:
                    start_time = time.time()
                    self.udp_send_sock.sendto(b'', (target_ip, port))
                    data, addr = self.icmp_recv_socket.recvfrom(1024)
                    hop_time = round((time.time() - start_time) * 1000, 2)
                    hop_ip = addr[0]

                    geo = self.get_geolocation(hop_ip)
                    result = {
                        'hop': ttl,
                        'ip': hop_ip,
                        'time_ms': hop_time,
                        'country': geo.get('country', 'Unknown'),
                        'regionName': geo.get('regionName', 'Unknown'),
                        'city': geo.get('city', 'Unknown'),
                        'lat': geo.get('lat'),
                        'lon': geo.get('lon')
                    }
                    hops.append(result)

                    print(
                        f"{ttl:2d}  {hop_time:6}ms  {hop_ip:15}  {geo.get('city', '?'):15}  {geo.get('country', '?')}")

                    if hop_ip == target_ip:
                        return hops
                    break

                except socket.timeout:
                    if attempt == self.retries - 1:
                        print(f"{ttl:2d}  {'-':6}  {'*':15}  {'Timeout':15}")
                except Exception as e:
                    print(f"{ttl:2d}  {'-':6}  {'*':15}  {f'Error: {str(e)}':15}")
                    break

            time.sleep(0.1)  # Mica pauza intre incercari

        return hops

    def save_results(self, target: str, hops: List[Dict], location: str) -> str:
        # Salveaza rezultatele in format JSON
        os.makedirs("results", exist_ok=True)
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = f"results/{target.replace('.', '_')}_{location}_{timestamp}.json"

        with open(filename, 'w') as f:
            json.dump({
                'target': target,
                'location': location,
                'timestamp': timestamp,
                'hops': hops
            }, f, indent=2)

        return filename

    def plot_route(self, target: str, hops: List[Dict], location: str) -> str:
        # Genereaza harta cu traseul
        valid_hops = [h for h in hops if h.get('lat') is not None and h.get('lon') is not None]
        if not valid_hops:
            return None

        m = folium.Map(location=[valid_hops[0]['lat'], valid_hops[0]['lon']], zoom_start=4)

        for i, hop in enumerate(valid_hops):
            popup_content = f"""
            <div style="width: 200px;">
                <h4 style="margin-bottom: 5px;">Hop #{hop['hop']}</h4>
                <hr style="margin: 5px 0;">
                <b>IP:</b> {hop['ip']}<br>
                <b>Time:</b> {hop['time_ms']} ms<br>
                <b>Location:</b> {hop['city']}, {hop['regionName']}<br>
                <b>Country:</b> {hop['country']}
            </div>
            """

            icon = folium.DivIcon(
                icon_size=(30, 30),
                icon_anchor=(15, 15),
                html=f"""
                <div style="
                    background: {'red' if i == len(valid_hops) - 1 else 'blue'};
                    color: white;
                    font-weight: bold;
                    border: 2px solid white;
                    border-radius: 50%;
                    width: 30px;
                    height: 30px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">{hop['hop']}</div>
                """
            )

            folium.Marker(
                [hop['lat'], hop['lon']],
                popup=folium.Popup(popup_content, max_width=250),
                icon=icon
            ).add_to(m)

        folium.PolyLine(
            [[h['lat'], h['lon']] for h in valid_hops],
            color='blue', weight=2.5, opacity=0.8
        ).add_to(m)

        os.makedirs("maps", exist_ok=True)
        map_file = f"maps/{target.replace('.', '_')}_{location}_{datetime.now().strftime('%Y%m%d_%H%M%S')}.html"
        m.save(map_file)
        return map_file


def test_site(tracer, target, location):
    # Testeaza un singur site si afiseaza rezultatele
    print(f"\nTesting {target} from {location.upper()}...")
    hops = tracer.trace(target)

    if hops:
        json_file = tracer.save_results(target, hops, location)
        map_file = tracer.plot_route(target, hops, location)
        print(f"Results saved: {json_file}")
        if map_file:
            print(f"Map generated: {map_file}")


def main():
    # Lista de site-uri pentru test
    targets = [
        "digi.ro", "emag.ro", "unibuc.ro",
        "baidu.cn", "qq.com",
        "news24.com", "capetown.gov.za",
        "abc.net.au", "naa.gov.au",
        "google.com", "amazon.com", "gov.de"
    ]

    # Verifica argumentele liniei de comanda
    if len(sys.argv) > 1 and sys.argv[1] == "--test":
        # Modul de test - ruleaza pe toate site-urile
        location = input("Enter location (e.g., HOME, VPN-Japan): ").strip()
        tracer = Traceroute()

        for target in targets:
            test_site(tracer, target, location)
    elif len(sys.argv) > 2:
        # Modul normal - testeaza un singur site
        target = sys.argv[1]
        location = sys.argv[2]
        tracer = Traceroute()
        test_site(tracer, target, location)
    else:
        # Afiseaza instructiuni de utilizare
        print("Usage:")
        print("  For single site: sudo python3 traceroute.py <site> <location>")
        print("  For all tests:   sudo python3 traceroute.py --test")
        print("\nExample:")
        print("  sudo python3 traceroute.py google.co.jp VPN-Japan")
        print("  sudo python3 traceroute.py --test")


if __name__ == "__main__":
    main()