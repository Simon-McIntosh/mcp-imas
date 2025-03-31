# AMNS Data Schema

This document provides a visualization of the `amns_data` schema using a Mermaid diagram.

```mermaid
classDiagram
    class amns_data {
        +ids_properties
        +z_n: INT_0D
        +a: FLT_0D
        +process: amns_data_process [0..20]
        +coordinate_system: amns_data_coordinate_system [0..20]
        +release: amns_data_release [0..100]
        +code: code_constant
    }

    class amns_data_process {
        +source: STR_0D
        +provider: STR_0D
        +citation: STR_0D
        +name: STR_0D
        +reactants: amns_data_process_reactant [0..5]
        +products: amns_data_process_reactant [0..5]
        +table_dimension: INT_0D
        +coordinate_index: INT_0D
        +result_label: STR_0D
        +result_units: STR_0D
        +result_transformation: INT_0D
        +charge_state: amns_data_process_charge_state [0..75]
    }

    class amns_data_process_reactant {
        +name: STR_0D
        +element: plasma_composition_neutral_element_constant [0..5]
        +role: identifier
        +mass: FLT_0D
        +charge: FLT_0D
        +relative_charge: INT_0D
        +multiplicity: FLT_0D
        +metastable: INT_1D
        +metastable_label: STR_0D
    }

    class amns_data_release {
        +description: STR_0D
        +date: STR_0D
        +data_entry: amns_data_data_entry [0..30]
    }

    class amns_data_data_entry {
        +description: STR_0D
        +shot: INT_0D
        +run: INT_0D
    }

    class amns_data_coordinate_system {
        +coordinate: amns_data_coordinate_system_coordinate [0..6]
    }

    class amns_data_coordinate_system_coordinate {
        +name: STR_0D
        +values: FLT_1D
        +interpolation_type: INT_0D
        +extrapolation_type: INT_1D
        +value_labels: STR_1D
        +units: STR_0D
        +transformation: INT_0D
        +spacing: INT_0D
    }

    amns_data --> amns_data_process
    amns_data --> amns_data_coordinate_system
    amns_data --> amns_data_release
    amns_data_process --> amns_data_process_reactant
    amns_data_process --> amns_data_process_charge_state
    amns_data_release --> amns_data_data_entry
    amns_data_coordinate_system --> amns_data_coordinate_system_coordinate
```