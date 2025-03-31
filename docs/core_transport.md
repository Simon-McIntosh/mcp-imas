# Core Transport Schema

This document provides a visualization of the `core_transport` schema using a Mermaid diagram.

```mermaid
classDiagram
    class core_transport {
        +ids_properties
        +vacuum_toroidal_field: b_tor_vacuum_1
        +model: core_transport_model [0..18]
        +code
        +time
    }

    class core_transport_model {
        +comment: STR_0D
        +identifier: identifier
        +flux_multiplier: FLT_0D
        +profiles_1d: core_transport_model_profiles_1d [*]
        +code: code_with_timebase
    }

    class core_transport_model_profiles_1d {
        +grid_d: core_radial_grid
        +grid_v: core_radial_grid
        +grid_flux: core_radial_grid
        +conductivity_parallel: FLT_1D
        +electrons: core_transport_model_electrons
        +total_ion_energy: core_transport_model_1_energy
        +momentum_phi: core_transport_model_1_momentum
        +e_field_radial: FLT_1D
        +ion: core_transport_model_ions [*]
        +neutral: core_transport_model_neutral [*]
        +time: flt_type
    }

    core_transport --> core_transport_model
    core_transport_model --> core_transport_model_profiles_1d
```