# Camera X-Rays Schema

This document provides a visualization of the `camera_x_rays` schema using a Mermaid diagram.

```mermaid
classDiagram
    class camera_x_rays {
        +ids_properties
        +name: STR_0D
        +description: STR_0D
        +frame: camera_x_rays_frame [*]
        +photon_energy: FLT_1D
        +quantum_efficiency: FLT_3D
        +energy_threshold_lower: FLT_2D
        +energy_configuration_name: STR_0D
        +pixel_status: INT_2D
        +aperture: detector_aperture
        +camera: camera_geometry
        +filter_window: filter_window
        +exposure_time: FLT_0D
        +readout_time: FLT_0D
        +latency: FLT_0D
        +detector_humidity: signal_flt_1d
        +detector_temperature: signal_flt_1d
        +code
        +time
    }

    class camera_x_rays_frame {
        +counts_n: INT_2D
        +time: flt_type
    }

    camera_x_rays --> camera_x_rays_frame
```