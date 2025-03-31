# Core Instant Changes Schema

This document provides a visualization of the `core_instant_changes` schema using a Mermaid diagram.

```mermaid
classDiagram
    class core_instant_changes {
        +ids_properties
        +vacuum_toroidal_field: b_tor_vacuum_1
        +change: core_instant_changes_change [0..10]
        +code
        +time
    }

    class core_instant_changes_change {
        +identifier: identifier
        +profiles_1d: core_profiles_profiles_1d [*]
    }

    class core_profiles_profiles_1d {
        // Define attributes for core_profiles_profiles_1d if needed
    }

    core_instant_changes --> core_instant_changes_change
    core_instant_changes_change --> core_profiles_profiles_1d
```