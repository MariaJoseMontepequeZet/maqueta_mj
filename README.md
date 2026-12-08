# maqueta_mj

Maqueta navegable de una tienda en línea de artículos ecuestres en Guatemala, con vista de cliente y
vista de administración. Todos los datos son de muestra: no se cobra nada ni se envían datos a ningún
servidor.

**Ver la maqueta:** https://mariajosemontepequezet.github.io/maqueta_mj/

## Cuentas de demostración

| Cuenta | Correo | Contraseña |
|---|---|---|
| Cliente | `usuario@ejemplo.com` | `usuario123` |
| Administración | `admin@ejemplo.com` | `admin123` |
| Estadísticas (solo lectura) | `reportes@ejemplo.com` | `reportes123` |

También se puede entrar como invitado. No uses contraseñas reales.

## Qué se puede recorrer

- **Cliente:** pasillo de categorías como puertas de establo, productos en tarjetas que se voltean,
  ficha de producto, carrito con cupón y envío, y Mi cuenta con pedidos, direcciones y deseos.
- **Administración:** mesa de trabajo con lo urgente, inventario, nuevo producto con fotos,
  importar y exportar inventario en CSV, pedidos con cambio de estado, cupones, personas y
  estadísticas con gráficas.

Lo que cada persona hace se guarda solo en su navegador. "Restablecer datos", en la administración,
vuelve a los datos de muestra.

## Ejecutar en tu equipo

Requiere Node 20 o superior.

```powershell
node servidor.mjs
```

Abre `http://localhost:4321`.

## Diseño

Verde establo, cuero, crema y latón. Títulos en Gloock y texto en Schibsted Grotesk. Respeta la
preferencia de reducir animaciones y se usa con teclado.
