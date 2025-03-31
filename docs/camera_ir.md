# Camera IR Schema

This document provides a visualization of the `camera_ir` schema using a Mermaid diagram.

```mermaid
classDiagram
    class camera_ir {
        +ids_properties
        +name: STR_0D
        +calibration: camera_ir_calibration
        +frame: camera_ir_frame [*]
        +midplane: identifier_static
        +frame_analysis: camera_ir_frame_analysis [*]
        +optical_element: optical_element [0..10]
        +fibre_bundle: fibre_bundle
        +latency: FLT_0D
        +code
        +time
    }

    class camera_ir_calibration {
        +luminance_to_temperature: INT_2D
        +transmission_barrel: INT_2D
        +transmission_mirror: INT_2D
        +transmission_window: INT_2D
        +optical_temperature: INT_2D
    }

    class camera_ir_frame {
        +surface_temperature: FLT_2D
        +time: flt_type
    }

    class camera_ir_frame_analysis {
        +sol_heat_decay_length: FLT_0D
        +distance_separatrix_midplane: FLT_1D
        +power_flux_parallel: FLT_1D
        +time: flt_type
    }

    camera_ir --> camera_ir_calibration
    camera_ir --> camera_ir_frame
    camera_ir --> camera_ir_frame_analysis
```