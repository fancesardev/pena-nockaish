print("=========CALCULADORA ESTADISTICA=========")
conjunto = input("ingresa los datos separados por comas: ") 
lista_sucesos = conjunto.split(",")
suceso_buscado = input("¿Que suceso quieres calcular?: ")
#calculamos
casos_totales=len(lista_sucesos)
casos_farovales =lista_sucesos.count(suceso_buscado)

if casos_totales == 0:
    print("no ingresaste ningun suceso")
else:
    probabilidad = casos_farovales/casos_totales

    print("-----RESULTADOS-----")
    print(f"Total de sucesos: {casos_totales}")
    print(f"Veces que ocurrio '{suceso_buscado}': '{casos_farovales}'")
    print(f"Probabilidad: {probabilidad:.2f} (o{probabilidad*100:.2f}%)")
