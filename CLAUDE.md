# SGSF - Sistema de Gestión de Salud Familiar

## Reglas Críticas de Desarrollo
- **Inmutabilidad:** Los registros médicos NO se editan. Solo se crean o se eliminan con un motivo documentado.
- **Seguridad:** Los datos de salud son sensibles. Todo debe estar protegido por autenticación.
- **Tecnologías:** Next.js, Tailwind CSS, Supabase (DB & Auth), Lucide React (Iconos).
- **Estilo de Código:** Funcional, TypeScript estricto, componentes pequeños y reutilizables.

## Estructura de Datos (Esquema Inicial)
- **Profiles:** id, email, nombre, fecha_nacimiento, genero, condiciones_base.
- **Medical_Records:** id, user_id, tipo (Examen/Signo/Fisico), valor, unidad, fecha_ensayo, lugar, subido_por.
- **Audit_Logs:** id, record_id, accion (DELETE), motivo, usuario, timestamp.
- **Reminders:** id, user_id, descripcion, fecha_limite, frecuencia_meses.

## Guía de Estilo de UI
- Colores: Azul médico (#2563eb) para acciones, Rojo (#dc2626) para alertas de valores anómalos.
- Dashboard: Vista temporal (gráficos) de evolución de peso, glicemia y presión.