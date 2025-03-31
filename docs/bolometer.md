# Bolometer Schema

This document provides a visualization of the `bolometer` schema using a Mermaid diagram.

```mermaid
classDiagram
    class bolometer {
        +ids_properties
        +camera: bolometer_camera [0..10]
        +power_radiated_total: FLT_1D
        +power_radiated_inside_lcfs: FLT_1D
        +power_radiated_validity: INT_1D
        +grid_type: identifier
        +grid: profiles_2d_grid
        +power_density: signal_flt_3d
        +latency: FLT_0D
        +code
        +time
    }

    class bolometer_camera {
        +name: STR_0D
        +description: STR_0D
        +channel: bolometer_channel [0..500]
    }

    class bolometer_channel {
        +name: STR_0D
        +description: STR_0D
        +detector: detector_aperture
        +aperture: detector_aperture [0..5]
        +subcollimators_n: INT_0D
        +subcollimators_separation: FLT_0D
        +etendue: FLT_0D
        +etendue_method: identifier_static
        +line_of_sight: line_of_sight_3points
        +power: signal_flt_1d
        +validity_timed: signal_int_1d
        +validity: INT_0D
    }

    bolometer --> bolometer_camera
    bolometer_camera --> bolometer_channel
```