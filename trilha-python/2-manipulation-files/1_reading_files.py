arquivo = open("name.txt", "r")
linhas = arquivo.readlines()

for linha in linhas:
  print(f"Linha: {linha.strip()}")