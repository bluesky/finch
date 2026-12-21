import { TiledAuthProvider } from './types';
export type LoginUsernamePasswordProps = {
    onSuccess: () => void;
    /** Not used for requests: the client (and its base URL) comes from TiledApiProvider. */
    url?: string;
    setWarning: (warning: string | null) => void;
    handleCancel: () => void;
    provider?: TiledAuthProvider;
};
export default function LoginUsernamePassword({ onSuccess, setWarning, handleCancel, provider, }: LoginUsernamePasswordProps): import("react/jsx-runtime").JSX.Element;
//# sourceMappingURL=LoginUsernamePassword.d.ts.map