# Charge Exchange Schema

This document provides a visualization of the `charge_exchange` schema using a Mermaid diagram.

```mermaid
classDiagram
    class charge_exchange {
        +ids_properties
        +aperture: detector_aperture
        +etendue: FLT_0D
        +etendue_method: identifier_static
        +channel: charge_exchange_channel [0..100]
        +latency: FLT_0D
        +code
        +time
    }

    class charge_exchange_channel {
        +name: STR_0D
        +description: STR_0D
        +position: rphiz1d_dynamic_aos1
        +t_i_average: signal_flt_1d
        +t_i_average_method: identifier
        +zeff: signal_flt_1d
        +zeff_method: identifier
        +zeff_line_average: signal_flt_1d
        +zeff_line_average_method: identifier
        +momentum_phi: signal_flt_1d
        +momentum_phi_method: identifier
        +ion: charge_exchange_channel_ion [0..13]
        +bes: charge_exchange_channel_bes
        +ion_fast: charge_exchange_channel_ion_fast [0..5]
        +spectrum: charge_exchange_channel_spectrum [0..3]
    }

    class charge_exchange_channel_ion {
        +a: FLT_0D
        +z_ion: FLT_0D
        +z_n: INT_0D
        +name: STR_0D
        +t_i: signal_flt_1d
        +t_i_method: identifier
        +velocity_phi: signal_flt_1d
        +velocity_phi_method: identifier
        +velocity_pol: signal_flt_1d
        +velocity_pol_method: identifier
        +n_i_over_n_e: signal_flt_1d
        +n_i_over_n_e_method: identifier
    }

    charge_exchange --> charge_exchange_channel
    charge_exchange_channel --> charge_exchange_channel_ion
```