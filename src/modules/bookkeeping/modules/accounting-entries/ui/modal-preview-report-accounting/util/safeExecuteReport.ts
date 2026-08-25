export const safeExecuteReport = async (label: string, executor: () => Promise<any>) => {
    try {
        await executor();

        console.log(`✅ ${label} generado correctamente`);
        return { label, success: true };

    } catch (error) {
        console.error(`❌ Error generando ${label}:`, error);
        return { label, success: false, error };
    }
};