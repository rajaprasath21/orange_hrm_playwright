import { test, expect } from '@playwright/test';
import { PurchaseOrder } from '../../interfaces/PoData';
import poData from '../../test-data/ui/po-data.json';

test('Retrieve PO details',{
    tag: ['@QA', '@DEV'],
    annotation: {
        type: 'Testcase Link',
        description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/edit/5/"
    }
}, async () => {

    const purchaseOrders: PurchaseOrder[] = poData;

    for(const purchaseOrder of purchaseOrders){

        console.log("PO:", purchaseOrder.PO);
        console.log("Vendor:", purchaseOrder.Vendor);

        // Retrieve all PO lines
        for(const line of purchaseOrder.lines){
            console.log("Line Number:", line.poLineNo);
            console.log("SKU:", line.sku);
            console.log("Quantity:", line.qty);
            console.log("LOT:", line.lot ?? "Not Available");
        }
    }

});