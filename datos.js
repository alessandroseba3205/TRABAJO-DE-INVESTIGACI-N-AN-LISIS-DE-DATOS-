// Aquí está todo el contenido. La página lo lee y se arma sola (no hay imágenes).
const AUTOR = "Juarez Ayala Alessandro Sebastian";
const DOCENTE = "Jhon Edward Requejo Mejia";
const SECCION = "Sección 38016";
const CURSO = "Análisis de Datos";

const CONCLUSION = "Lo que más me sirvió del curso fue ver que Python no es solo para programadores: " +
  "con unas pocas líneas pude limpiar una tabla, sacar totales por producto y convertirlo en un gráfico. " +
  "Como estudiante de contabilidad, me quedo con la idea de que ordenar bien los datos antes de graficar " +
  "evita muchos errores, y que un dashboard bien armado explica en segundos lo que antes tomaba un reporte de cientos de filas.";

const UNIDADES = [
  {
    id: 1, color: "#3b6cf6",
    titulo: "Fundamentos de Python en Google Colab",
    resumen: "El punto de partida: aprender a trabajar en Colab y a pensar paso a paso para que la computadora haga los cálculos repetitivos por nosotros.",
    herramientas: ["Google Colab", "Jupyter", "Python 3"],
    conceptos: [
      ["Dato → información", "Un dato suelto no dice mucho; cuando se ordena y se le da contexto se vuelve información útil para decidir."],
      ["Variables y tipos", "Son cajitas con nombre donde guardamos valores: int, float, str, bool y listas."],
      ["Condicionales", "if / elif / else permiten que el programa decida según una regla, por ejemplo si un gasto supera el presupuesto."],
      ["Bucles", "for recorre una lista; while repite mientras se cumpla una condición. Evitan copiar y pegar código."],
      ["Funciones", "Bloques con nombre que se escriben una vez y se reutilizan (def ... return). Es la base de la modularidad."]
    ],
    codigo: `def calcular_total(monto, moneda):
    if moneda == "USD":
        monto = monto * 3.75      # tipo de cambio
    igv = monto * 0.18
    return monto + igv

print(calcular_total(1000, "PEN"))`,
    demo: "igv",
    pasos: null
  },
  {
    id: 2, color: "#12a37f",
    titulo: "Manipulación de datos con NumPy y Pandas",
    resumen: "Aquí los datos ya vienen de archivos reales. Se aprende a cargarlos, limpiarlos y resumirlos antes de analizarlos.",
    herramientas: ["NumPy", "Pandas", "read_csv", "read_excel", "groupby"],
    conceptos: [
      ["ndarray (NumPy)", "Un arreglo numérico rápido que permite operar todos los valores a la vez, sin bucles."],
      ["DataFrame", "La tabla de Pandas: filas y columnas con nombre, parecida a una hoja de Excel."],
      ["Carga y exportación", "pd.read_csv y pd.read_excel traen los datos; to_csv los guarda de vuelta."],
      ["Limpieza", "Revisar nulos con isnull, rellenarlos con fillna, quitar filas con dropna y eliminar duplicados."],
      ["Transformación", "Filtrar filas, crear columnas nuevas y agrupar con groupby para obtener totales."]
    ],
    codigo: `import pandas as pd

df = pd.read_excel("productos.xlsx")
df["Cantidad"] = df["Cantidad"].fillna(0)
df = df.drop_duplicates()
df["Ingreso"] = df["Cantidad"] * df["Precio"]
print(df.groupby("Marca")["Ingreso"].sum())`,
    demo: "pandas"
  },
  {
    id: 3, color: "#e08a1e",
    titulo: "Visualización con Matplotlib y Seaborn",
    resumen: "Los números se entienden mejor dibujados. Matplotlib da la base y Seaborn simplifica los gráficos estadísticos.",
    herramientas: ["Matplotlib", "Seaborn", "plt.savefig"],
    conceptos: [
      ["Matplotlib", "La librería base: plt.plot, plt.bar, plt.pie y plt.scatter cubren casi todo."],
      ["Seaborn", "Se apoya en Matplotlib y da gráficos más bonitos y estadísticos con menos código."],
      ["Elegir el gráfico", "Barras para comparar, líneas para tendencias, pastel para partes de un total, dispersión para relaciones."],
      ["Boxplot y violín", "Muestran cómo se distribuyen los datos y ayudan a detectar valores atípicos."],
      ["Personalización", "Títulos, etiquetas, colores, leyendas, cuadrícula y estilos (ggplot, seaborn) hacen que se lea mejor."]
    ],
    codigo: `import matplotlib.pyplot as plt
import seaborn as sns

plt.style.use("ggplot")
sns.barplot(x=productos, y=ventas, palette="pastel")
plt.title("Ventas por producto")
plt.savefig("ventas.png")
plt.show()`,
    demo: "graficos"
  },
  {
    id: 4, color: "#a24df0",
    titulo: "Dashboards con Google Looker Studio",
    resumen: "Se pasa del código a una herramienta visual: conectar los datos, prepararlos y armar un panel interactivo para quien toma decisiones.",
    herramientas: ["Looker Studio", "Google Sheets", "Campos calculados"],
    conceptos: [
      ["Fuente de datos", "El puente entre Looker y el archivo original: Google Sheets, Excel, BigQuery, etc."],
      ["Campos y métricas", "Las dimensiones describen (producto, mes) y las métricas se suman o promedian (ventas)."],
      ["Transformación", "Se corrigen tipos, formatos de fecha y texto para que los indicadores sean confiables."],
      ["Campo calculado", "Una fórmula propia dentro de la fuente, como Ingreso = Cantidad * Precio."],
      ["Dashboard", "Una sola pantalla con KPIs, gráficos y filtros en lugar de un reporte con 500 filas."]
    ],
    codigo: null,
    demo: "dashboard",
    pasos: ["Conectar la fuente de datos (por ejemplo, una hoja de Google Sheets).",
            "Revisar los tipos de campo y crear los campos calculados necesarios.",
            "Agregar tarjetas con los KPIs principales (ventas totales, clientes).",
            "Añadir gráficos por producto, categoría y mes.",
            "Poner filtros para que el usuario explore y compartir el informe."]
  }
];
