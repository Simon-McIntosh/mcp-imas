# Camera Visible Schema

This document provides a visualization of the `camera_visible` schema using a Mermaid diagram.

```mermaid
classDiagram
    class camera_visible {
        +ids_properties
        +name: STR_0D
        +channel: camera_visible_channel [0..20]
        +latency: FLT_0D
        +code
        +time
    }

    class camera_visible_channel {
        +name: STR_0D
        +aperture: detector_aperture [0..3]
        +viewing_angle_alpha_bounds: FLT_1D
        +viewing_angle_beta_bounds: FLT_1D
        +detector: camera_visible_detector [0..10]
        +optical_element: optical_element [0..10]
        +fibre_bundle: fibre_bundle
    }

    class camera_visible_detector {
        +pixel_to_alpha: FLT_1D
        +pixel_to_beta: FLT_1D
        +wavelength_lower: FLT_0D
        +wavelength_upper: FLT_0D
        +counts_to_radiance: FLT_2D
        +exposure_time: FLT_0D
        +noise: FLT_0D
        +columns_n: INT_0D
        +lines_n: INT_0D
        +frame: camera_visible_frame [*]
        +geometry_matrix: camera_visible_geometry_matrix
    }

    class camera_visible_frame {
        +image_raw: INT_2D
        +radiance: FLT_2D
        +time: flt_type
    }

    class camera_visible_geometry_matrix {
        +with_reflections: camera_visible_geometry_matrix_step2
        +without_reflections: camera_visible_geometry_matrix_step2
        +interpolated: camera_visible_geometry_matrix_interpolated
        +voxel_map: INT_3D
        +voxels_n: INT_0D
        +emission_grid: geometry_matrix_emission
    }

    camera_visible --> camera_visible_channel
    camera_visible_channel --> camera_visible_detector
    camera_visible_detector --> camera_visible_frame
    camera_visible_detector --> camera_visible_geometry_matrix
```