import { TiledAuthProvider } from './types';
export type LoginOIDCProps = {
    handleCancel: () => void;
    provider: TiledAuthProvider;
    onSuccess: () => void;
    oidcRedirectUrl?: string;
};
export default function LoginOIDC({ handleCancel, provider, onSuccess, oidcRedirectUrl, }: LoginOIDCProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=LoginOIDC.d.ts.map