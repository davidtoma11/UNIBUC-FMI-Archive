import os
import json
from datetime import datetime
from collections import defaultdict


def get_all_files(location):
    """Get all files for specific location"""
    all_reports = []

    if not os.path.exists('results'):
        raise FileNotFoundError("Folder 'results' missing")

    for filename in os.listdir('results'):
        if f'_{location}_' in filename and filename.endswith('.json'):
            parts = filename.split('_')
            target = '.'.join(parts[:-3])

            all_reports.append({
                'target': target,
                'json': f"results/{filename}",
                'timestamp': '_'.join(parts[-2:]).replace('.json', '')
            })

    if not all_reports:
        available_files = '\n'.join(os.listdir('results'))
        raise FileNotFoundError(
            f"No files found for location '{location}'. Available files:\n{available_files}"
        )

    return sorted(all_reports, key=lambda x: x['timestamp'], reverse=True)


def generate_metrics(data):
    """Extract key metrics from route data"""
    hops = data['hops']
    countries = set()
    total_time = 0

    for hop in hops:
        if hop.get('country') and hop['country'] not in ['Private', 'Unknown']:
            countries.add(hop['country'])
        if isinstance(hop.get('time_ms'), (int, float)):
            total_time += hop['time_ms']

    return {
        'target': data['target'],
        'total_time': round(total_time, 2),
        'countries': len(countries),
        'hops': len(hops)
    }


def generate_comprehensive_report(location):
    """Generate report with individual tables and summary at end"""
    reports = get_all_files(location)
    os.makedirs("reports", exist_ok=True)
    report_file = f"reports/Full_Report_{location}.md"

    md_content = f"""# Traceroute Report - {location}

**Generated**: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}  
**Targets analyzed**: {len(reports)}

## Individual Route Details
"""

    all_metrics = []

    # Individual route tables
    for report in reports:
        with open(report['json']) as f:
            data = json.load(f)
            data['target'] = report['target']
            metrics = generate_metrics(data)
            all_metrics.append(metrics)

            md_content += f"\n### {report['target']}\n"
            md_content += """| Hop | IP | Time (ms) | Country | City |
|-----|----|----------|---------|------|"""

            for hop in data['hops']:
                md_content += f"\n| {hop['hop']} | {hop['ip']} | {hop.get('time_ms', '-')} | " \
                              f"{hop.get('country', '?')} | {hop.get('city', '?')} |"

            md_content += "\n"

    # Summary metrics table at the end
    md_content += """
## Summary Metrics
| Target | Total Time (ms) | Countries Visited | Total Hops |
|--------|----------------|------------------|-----------|"""

    for metrics in all_metrics:
        md_content += f"\n| {metrics['target']} | {metrics['total_time']} | " \
                      f"{metrics['countries']} | {metrics['hops']} |"

    # Comparative analysis
    if all_metrics:
        fastest = min(all_metrics, key=lambda x: x['total_time'])
        slowest = max(all_metrics, key=lambda x: x['total_time'])
        most_countries = max(all_metrics, key=lambda x: x['countries'])

        md_content += f"""
\n### Key Findings:
- Fastest route: {fastest['target']} ({fastest['total_time']} ms)
- Slowest route: {slowest['target']} ({slowest['total_time']} ms)
- Most countries traversed: {most_countries['target']} ({most_countries['countries']} countries)
"""

    with open(report_file, 'w') as f:
        f.write(md_content)

    print(f"Report generated: {report_file}")
    return report_file


if __name__ == "__main__":
    import sys

    if len(sys.argv) != 2:
        print("Usage: python full_report.py <location>")
        print("Example: python full_report.py HOME")
        sys.exit(1)

    location = sys.argv[1]
    generate_comprehensive_report(location)