# Barometry Schema

This document provides a visualization of the `barometry` schema using a Mermaid diagram.

```mermaid
classDiagram
    class barometry {
        +ids_properties
        +gauge: barometry_gauge [0..20]
        +latency: FLT_0D
        +code
        +time
    }

    class barometry_gauge {
        +name: STR_0D
        +type: identifier_static
        +position: rphiz0d_static
        +pressure: signal_flt_1d
        +calibration_coefficient: FLT_0D
    }

    barometry --> barometry_gauge
```