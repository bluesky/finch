import{j as c}from"./jsx-runtime-Cf8x2fCZ.js";import{T as n}from"./TableDeviceControllerWithRBV-CFha__Xc.js";import{u as t}from"./useOphydPVSocket-BQXMpEd6.js";import{w as d}from"./decorator-DVMmuEML.js";import{c as R}from"./beamstopBeamline-C3y76WSb.js";import"./index-yBjzXJbu.js";import"./index-qFB6NJoA.js";import"./Lock.es-Crq9QQJl.js";import"./IconBase.es-j_BKDH6u.js";import"./ControllerRelativeMove-pwQuu0bh.js";import"./utils-DuMXYCiK.js";import"./InputNumber-rfIn0inC.js";import"./SelectDropdown-Dut_pVa5.js";import"./index-D0DZUkqx.js";import"./index-fNjTmf9T.js";import"./floating-ui.dom-rnI921Cb.js";import"./OphydTransportContext-Bv2h9ECK.js";import"./apiUtils-BqK0916d.js";import"./FinchConfigProvider-CtYFVTJV.js";import"./OphydTransportProvider-B3QJ3R_j.js";import"./createOphydSim-DclSWsyt.js";import"./noise-XnIOHifa.js";import"./detector-CYqPFYg_.js";const z={title:"Ophyd Components/TableDeviceControllerWithRBV",component:n,tags:["autodocs"],parameters:{layout:"padded",docs:{description:{component:"Tabular multi-device controller with a separate readback column. It takes a\n`devices` map (setpoints) and a `devicesRBV` map (readbacks) plus the move /\nlock / expand callbacks."}}},decorators:[d(R)]},_=["bl531_xps2:beamstop_x_mm","bl531_xps2:beamstop_y_mm"],u=["bl531_xps2:beamstop_x_mm.RBV","bl531_xps2:beamstop_y_mm.RBV"];function b(){const{devices:p,handleSetValueRequest:m,toggleDeviceLock:l,toggleExpand:i}=t(_),{devices:r}=t(u);return c.jsx(n,{devices:p,devicesRBV:r,handleSetValueRequest:m,toggleDeviceLock:l,toggleExpand:i,collapsibleRelativeMove:!0})}const e={render:()=>c.jsx(b,{}),parameters:{docs:{source:{code:`const MOTORS = ['bl531_xps2:beamstop_x_mm', 'bl531_xps2:beamstop_y_mm'];
const MOTORS_RBV = ['bl531_xps2:beamstop_x_mm.RBV', 'bl531_xps2:beamstop_y_mm.RBV'];

const { devices, handleSetValueRequest, toggleDeviceLock, toggleExpand } =
    useOphydPVSocket(MOTORS);
const { devices: devicesRBV } = useOphydPVSocket(MOTORS_RBV);

<TableDeviceControllerWithRBV
    devices={devices}
    devicesRBV={devicesRBV}
    handleSetValueRequest={handleSetValueRequest}
    toggleDeviceLock={toggleDeviceLock}
    toggleExpand={toggleExpand}
    collapsibleRelativeMove
/>`,language:"tsx"}}}};var o,s,a;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => <ConnectedTable />,
  parameters: {
    docs: {
      source: {
        code: \`const MOTORS = ['bl531_xps2:beamstop_x_mm', 'bl531_xps2:beamstop_y_mm'];
const MOTORS_RBV = ['bl531_xps2:beamstop_x_mm.RBV', 'bl531_xps2:beamstop_y_mm.RBV'];

const { devices, handleSetValueRequest, toggleDeviceLock, toggleExpand } =
    useOphydPVSocket(MOTORS);
const { devices: devicesRBV } = useOphydPVSocket(MOTORS_RBV);

<TableDeviceControllerWithRBV
    devices={devices}
    devicesRBV={devicesRBV}
    handleSetValueRequest={handleSetValueRequest}
    toggleDeviceLock={toggleDeviceLock}
    toggleExpand={toggleExpand}
    collapsibleRelativeMove
/>\`,
        language: 'tsx'
      }
    }
  }
}`,...(a=(s=e.parameters)==null?void 0:s.docs)==null?void 0:a.source}}};const A=["Default"];export{e as Default,A as __namedExportsOrder,z as default};
