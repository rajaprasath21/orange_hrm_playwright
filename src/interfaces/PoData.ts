export interface POLine {
    poLineNo: number;
    sku: string;
    qty: number;
    lot?: string;
}

export interface PurchaseOrder {
    PO: string;
    Vendor: string;
    lines: POLine[];
}