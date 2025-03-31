# B Field Non-Axisymmetric Schema

This document provides a visualization of the `b_field_non_axisymmetric` schema using a Mermaid diagram.

```mermaid
classDiagram
    class b_field_non_axisymmetric {
        +ids_properties
        +configuration: STR_0D
        +control_surface_names: STR_1D
        +time_slice: b_field_na_time_slice [*]
        +code
        +time
    }

    class b_field_na_time_slice {
        +field_map: b_field_na_field_map
        +control_surface: b_field_na_surface [*]
        +time: flt_type
    }

    class b_field_na_field_map {
        +grid: rphiz1d_dynamic_aos3
        +b_field_r: FLT_3D
        +b_field_phi: FLT_3D
        +b_field_z: FLT_3D
        +ripple_amplitude: FLT_2D
    }

    class b_field_na_surface {
        +outline: rz1d_dynamic_aos
        +normal_vector: rz1d_dynamic_aos
        +phi: FLT_1D
        +n_phi: INT_1D
        +b_field_r: FLT_2D
        +b_field_phi: FLT_2D
        +b_field_z: FLT_2D
        +b_field_normal: FLT_2D
        +b_field_normal_fourier: CPX_2D
    }

    b_field_non_axisymmetric --> b_field_na_time_slice
    b_field_na_time_slice --> b_field_na_field_map
    b_field_na_time_slice --> b_field_na_surface
```