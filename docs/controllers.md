# Controllers Schema

This document provides a visualization of the `controllers` schema using a Mermaid diagram.

```mermaid
classDiagram
    class controllers {
        +ids_properties
        +linear_controller: controllers_linear_controller [0..20]
        +nonlinear_controller: controllers_nonlinear_controller [0..20]
        +time
        +code
    }

    class controllers_linear_controller {
        +name: STR_0D
        +description: STR_0D
        +controller_class: STR_0D
        +input_names: STR_1D
        +output_names: STR_1D
        +statespace: controllers_statespace
        +pid: controllers_pid
        +inputs: signal_flt_2d
        +outputs: signal_flt_2d
    }

    class controllers_nonlinear_controller {
        +name: STR_0D
        +description: STR_0D
        +controller_class: STR_0D
        +input_names: STR_1D
        +output_names: STR_1D
        +function: STR_0D
        +inputs: signal_flt_2d
        +outputs: signal_flt_2d
    }

    class controllers_statespace {
        +state_names: STR_1D
        +a: signal_flt_3d
        +b: signal_flt_3d
        +c: signal_flt_3d
        +d: signal_flt_3d
        +deltat: signal_flt_1d
    }

    class controllers_pid {
        +p: signal_flt_3d
        +i: signal_flt_3d
        +d: signal_flt_3d
        +tau: signal_flt_1d
    }

    controllers --> controllers_linear_controller
    controllers --> controllers_nonlinear_controller
    controllers_linear_controller --> controllers_statespace
    controllers_linear_controller --> controllers_pid
```