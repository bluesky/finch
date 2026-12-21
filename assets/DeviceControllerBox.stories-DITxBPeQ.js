import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{D as c}from"./DeviceControllerBox-CteToOmb.js";import{u as d}from"./useOphydPVSocket-BQXMpEd6.js";import{w as l}from"./decorator-DVMmuEML.js";import{d as m}from"./defaultBeamline-CDaBkxpt.js";import"./index-yBjzXJbu.js";import"./index-qFB6NJoA.js";import"./utils-DuMXYCiK.js";import"./Lock.es-Crq9QQJl.js";import"./IconBase.es-j_BKDH6u.js";import"./Question.es-DdhVUbXy.js";import"./InputNumber-rfIn0inC.js";import"./Button-BAZZxb_P.js";import"./icons-DhXjNaA5.js";import"./OphydTransportContext-Bv2h9ECK.js";import"./apiUtils-BqK0916d.js";import"./FinchConfigProvider-CtYFVTJV.js";import"./OphydTransportProvider-B3QJ3R_j.js";import"./createOphydSim-DclSWsyt.js";import"./noise-XnIOHifa.js";const P={title:"Ophyd Components/DeviceControllerBox",component:c,tags:["autodocs"],parameters:{layout:"centered",docs:{description:{component:"Single-device controller card (absolute + relative moves, lock). It is a plain\npresentational component: you feed it a `device` (and optional readback\n`deviceRBV`) plus the `handleSetValueRequest` / `handleLockClick` callbacks.\n\nYou obtain those from `useOphydPVSocket`, the same hook used against a real\nIOC. Below, the `defaultBeamline` sim serves `IOC:m1` / `IOC:m1.RBV`, so\nmoving the box animates the readback live. The sim providers are applied as a\ndecorator and are omitted from the sample code — the code shows exactly how\nyou would wire the component to a PV in your own app."}}},decorators:[l(m)]};function p(){const{devices:o,handleSetValueRequest:s,toggleDeviceLock:i}=d(["IOC:m1","IOC:m1.RBV"]);return r.jsx(c,{device:o["IOC:m1"],deviceRBV:o["IOC:m1.RBV"],handleSetValueRequest:s,handleLockClick:i})}const e={render:()=>r.jsx(p,{}),parameters:{docs:{source:{code:`const { devices, handleSetValueRequest, toggleDeviceLock } = useOphydPVSocket([
    'IOC:m1',
    'IOC:m1.RBV',
]);

<DeviceControllerBox
    device={devices['IOC:m1']}
    deviceRBV={devices['IOC:m1.RBV']}
    handleSetValueRequest={handleSetValueRequest}
    handleLockClick={toggleDeviceLock}
/>`,language:"tsx"}}}};var t,a,n;e.parameters={...e.parameters,docs:{...(t=e.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: () => <ConnectedBox />,
  parameters: {
    docs: {
      source: {
        code: \`const { devices, handleSetValueRequest, toggleDeviceLock } = useOphydPVSocket([
    'IOC:m1',
    'IOC:m1.RBV',
]);

<DeviceControllerBox
    device={devices['IOC:m1']}
    deviceRBV={devices['IOC:m1.RBV']}
    handleSetValueRequest={handleSetValueRequest}
    handleLockClick={toggleDeviceLock}
/>\`,
        language: 'tsx'
      }
    }
  }
}`,...(n=(a=e.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};const j=["Default"];export{e as Default,j as __namedExportsOrder,P as default};
