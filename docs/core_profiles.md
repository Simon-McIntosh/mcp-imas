# Core Profiles Schema

This document provides a visualization of the `core_profiles` schema using a Mermaid diagram.

```mermaid
classDiagram
    class core_profiles {
        +ids_properties
        +profiles_1d: core_profiles_profiles_1d [*]
        +profiles_2d: core_profiles_profiles_2d [*]
        +global_quantities: core_profiles_global_quantities
        +vacuum_toroidal_field: b_tor_vacuum_1
        +covariance: covariance_matrix
        +statistics: statistics [*]
        +code
        +time
    }

    class core_profiles_profiles_1d {
        // Define attributes for core_profiles_profiles_1d if needed
    }

    class core_profiles_profiles_2d {
        // Define attributes for core_profiles_profiles_2d if needed
    }

    class core_profiles_global_quantities {
        // Define attributes for core_profiles_global_quantities if needed
    }

    core_profiles --> core_profiles_profiles_1d
    core_profiles --> core_profiles_profiles_2d
    core_profiles --> core_profiles_global_quantities
```