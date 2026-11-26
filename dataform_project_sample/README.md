# Dataform Template - Equipo DataLake (`dl_dataform_project_sample`)

## 📋 Propósito del Proyecto

Este repositorio funciona como **plantilla estándar** para los desarrollos del equipo de ingeniería de datos utilizando **Google Cloud Dataform** y **BigQuery**. Su objetivo es homologar la estructura de código, el manejo de cargas incrementales, el versionamiento de registros y las prácticas de integración continua (CI/CD).

## 🏗️ Arquitectura y Estructura del Repositorio

El proyecto sigue una separación lógica por capas de procesamiento dentro del directorio `definitions/`:

```
dl_dataform_project_sample/
├── definitions/
│   ├── sources/             # Declaraciones de tablas origen (Capa Bronze / Landing)
│   ├── marts/               # Modelos incrementales con lógica de negocio e historificación
│   │   └── vistas/          # Vistas finales con la foto vigente para consumo (Capa Gold)
│   └── staging/             # Modelos con lógica intermedia de negocio y tratamiento de capa Bronze(Capa Silver)
├── includes/                # Funciones JavaScript reutilizables (macros/helpers)
├── workflow_settings.yaml   # Configuración global de GCP, datasets por defecto y variables
├── .gitignore               # Exclusión de archivos temporales y credenciales locales
└── README.md                # Documentación principal del proyecto

```

## ⚙️ Variables de Configuración (`workflow_settings.yaml`)

El pipeline soporta la inyección dinámica de parámetros en tiempo de compilación para controlar ventanas de reproceso o fechas de corte:

| Variable | Descripción | Formato / Ejemplo | 
| ----- | ----- | ----- | 
| `execution_date` | Fecha de referencia para la ejecución del flujo | `YYYY-MM-DD` (ej. `2026-02-01`) | 
| `id_ejecucion` | String dinamico de asignación de valor hexadecimal | 7e3e5444-c86e-476d-b298-d293771a9d2e | 
| `fch_delta_fin` | Fecha final para procesamiento incremental | `YYYY-MM-DD` | 

## 🚀 Guía Rápida para Desarrolladores

### 1. Configuración inicial (Primera vez)

Clona el repositorio en tu entorno local o Cloud Shell:

```
git clone https://github.com/sntovarr-epl/dl_dataform_project_sample.git
cd dl_dataform_project_sample

```

### 2. Flujo de trabajo en Dataform (Branching Model)

Para mantener la integridad de la rama `main`:

1. **Nunca** realices commits directamente sobre `main`.

2. Crea un workspace personal en Dataform (ej. `ws-<usuario>-<tarea>`).

3. Crea una rama derivada de `main` con el prefijo `feature/` (ej. `feature/nueva-dimension`).

4. Desarrolla, compila y valida tus cambios en BigQuery.

5. Haz `Commit` y `Push` hacia tu rama remota y abre un **Pull Request (PR)** hacia `main` para revisión y aprobación.

### 3. Comandos útiles de Dataform CLI

* **Validar sintaxis y grafo de dependencias:**

  ```
  dataform compile
  
  ```

* **Ejecutar pruebas unitarias en memoria:**

  ```
  dataform test
  
  ```

* **Ejecutar una acción específica con variables personalizadas:**

  ```
  dataform run --actions=NOMBRE_TABLA --vars=execution_date="2026-02-01"
  
  ```

* **Ejecutar en un dataset aislado de pruebas (sin afectar producción):**

  ```
  dataform run --schema-suffix="dev_usuario"
  
  ```

## 🤝 Equipo y Contacto

* **Responsable / Tech Lead:** Salvador Nivardy Tovar Rocha

* **Equipo:** Ingeniería de Datos / DataLake