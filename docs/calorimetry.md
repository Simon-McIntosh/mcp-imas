# Calorimetry Schema

This document provides a visualization of the `calorimetry` schema using a Mermaid diagram.

```mermaid
classDiagram
    class calorimetry {
        +ids_properties
        +group: calorimetry_group [0..25]
        +cooling_loop: calorimetry_cooling_loop [0..8]
        +latency: FLT_0D
        +code
        +time
    }

    class calorimetry_group {
        +name: STR_0D
        +description: STR_0D
        +component: calorimetry_group_component [0..40]
    }

    class calorimetry_group_component {
        +name: STR_0D
        +description: STR_0D
        +power: signal_flt_1d_validity
        +energy_cumulated: signal_flt_1d_validity
        +energy_total: data_flt_0d_constant_validity
        +temperature_in: signal_flt_1d_validity
        +temperature_out: signal_flt_1d_validity
        +mass_flow: signal_flt_1d_validity
        +transit_time: signal_flt_1d_validity
    }

    class calorimetry_cooling_loop {
        +name: STR_0D
        +description: STR_0D
        +temperature_in: signal_flt_1d_validity
        +temperature_out: signal_flt_1d_validity
        +mass_flow: signal_flt_1d_validity
    }

    calorimetry --> calorimetry_group
    calorimetry --> calorimetry_cooling_loop
    calorimetry_group --> calorimetry_group_component
```