with open('alibaba.in', 'r') as f:
    linie = f.readline().strip()
    numere = linie.split()

    x = int(numere[0])
    k = int(numere[1])
    n = int(f.readline().strip())


cifre = [int(c) for c in str(n)]
cifre.sort(reverse = True)
cifre_taiate = cifre[:k]
numar_ramas = int("".join([str(c) for c in cifre_taiate]))

with open('alibaba.out','w') as o:
    o.write(str(numar_ramas))


