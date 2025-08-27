export type TelegramInitDataVerification = {
    valid: boolean;
    error?: string;
    user?: {
        id: string;
        username?: string;
    };
};
export declare function verifyTelegramInitData(initData: string, botToken: string): TelegramInitDataVerification;
//# sourceMappingURL=telegram.d.ts.map