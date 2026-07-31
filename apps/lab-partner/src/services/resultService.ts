import { OrderResultItem } from '../types';

export const resultService = {
  async saveResults(orderId: string, results: OrderResultItem[], markCritical?: boolean): Promise<boolean> {
    await new Promise((res) => setTimeout(res, 200));
    console.log(`[resultService] Saved ${results.length} result parameters for order ${orderId}. Critical: ${markCritical}`);
    return true;
  },

  async validateAndApprove(orderId: string, validatorName: string, comments?: string): Promise<boolean> {
    await new Promise((res) => setTimeout(res, 250));
    console.log(`[resultService] Validated order ${orderId} by ${validatorName}`);
    return true;
  },

  async uploadReportPdf(orderId: string, file: File): Promise<{ fileName: string; fileSize: string; url: string }> {
    await new Promise((res) => setTimeout(res, 400));
    const sizeInMb = (file.size / (1024 * 1024)).toFixed(2) + ' MB';
    return {
      fileName: file.name,
      fileSize: sizeInMb,
      url: URL.createObjectURL(file),
    };
  },
};
