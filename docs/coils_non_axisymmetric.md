# Coils Non-Axisymmetric Schema

This document provides a visualization of the `coils_non_axisymmetric` schema using a Mermaid diagram.

```mermaid
classDiagram
    class coils_non_axisymmetric {
        +ids_properties
        +coil: coil [0..32]
        +latency: FLT_0D
        +code
        +time
    }

    class coil {
        // Define coil-specific attributes if needed
    }

    coils_non_axisymmetric --> coil
```