import { expect, test } from '../../fixtures/hooks-fixture';
import apiPathData from '../../test-data/api/api-path-data.json';
import restfulBookerData from '../../test-data/api/restful-booker-data.json';

test("Verify that the user is able to fetch the all booking ids using GET API", { 
    tag: ['@API', '@QA','@UAT'],
    annotation: {
        type: "API Test Case",
        description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/1/"
    }
}, async({ request })=>{
    
    const bookingIdsResp=await request.get(apiPathData.booking_path);
    const bookingIdsJsonResp=await bookingIdsResp.json();
    console.log(bookingIdsJsonResp);

    expect(bookingIdsResp.status()).toBe(200);
    expect(bookingIdsResp.statusText()).toBe("OK");
    //expect(bookingIdsResp.ok()).toBeTruthy();
    expect(bookingIdsResp).not.toBeNull();
    expect(bookingIdsResp.headers()['content-type']).toBe(restfulBookerData.content_type);
    console.log(bookingIdsResp.headers()['content-type'])
    //expect(bookingIdsResp.headers()['server']).toBe('Heroku');
})

test.describe.serial("API Testing for Booking", { 
    tag: ['@API', '@QA','@UAT'],
    annotation: {
        type: "API Test Group",
        description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/"
    }
}, async()=>{

    let currentBookingId: any;

    test("Creating the New booking using POST API",{
        tag: ['@API', '@QA', '@UAT'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/3/"
        }
    }, async({ request })=>{
    
        let bookingResp=await request.post(apiPathData.booking_path, { data: restfulBookerData.create_booking});
        const bookingJsonResp= await bookingResp.json();
        console.log(bookingJsonResp);
    
        expect(bookingResp.status()).toBe(200);
        expect(bookingResp.statusText()).toBe("OK");
        expect(bookingResp).not.toBeNull();
        expect(bookingJsonResp.bookingid).not.toBeNull();

        currentBookingId=bookingJsonResp.bookingid;
        console.log(currentBookingId);
        //expect(bookingJsonResp.booking.firstname).toBe(restfulBookerData.create_booking.firstname);
        expect(bookingJsonResp.booking).toMatchObject(restfulBookerData.create_booking);
    
    })

    test("Verify that the user is able to fetch the booking details for a booking id using GET API", {
        tag: ["@API", "@QA", "@UAT"],
        annotation: {
            type: "API Test Case Link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/2/"
        }
    },async({request})=>{
    
        //const bookingResp=await request.get(`${apiPathData.booking_path}/${restfulBookerData.booking_id}`);
        const bookingResp=await request.get(`${apiPathData.booking_path}/${currentBookingId}`);
        const bookingJsonResp=await bookingResp.json();
        console.log(bookingJsonResp);
    
        expect(bookingResp.status()).toBe(200);
        expect(bookingResp.statusText()).toBe("OK");
        //expect(bookingIdsResp.ok()).toBeTruthy();
        expect(bookingResp).not.toBeNull();
        expect(bookingJsonResp.firstname).not.toBeNull();
    })
    
    test("Updating the booking details using PUT API with API Key",{
        tag: ['@API', '@QA', '@UAT'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/3/"
        }
    }, async({ request })=>{
    
        //let bookingUpdateResp = await request.put(`${apiPathData.booking_path}/${restfulBookerData.booking_id}`,{
        let bookingUpdateResp = await request.put(`${apiPathData.booking_path}/${currentBookingId ?? 1}`,{
            headers: restfulBookerData.api_key_auth,
            data: restfulBookerData.update_booking
        });
    
        const bookingUpdateJsonResp=await bookingUpdateResp.json();
        console.log(bookingUpdateJsonResp);

        expect(bookingUpdateResp.status()).toBe(200);
        expect(bookingUpdateResp).not.toBeNull();
        expect(bookingUpdateJsonResp).toMatchObject(restfulBookerData.update_booking);
    
    })
    
    
    test("Updating the booking details using PUT API with Auth token",{
        tag: ['@API', '@QA', '@UAT'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/4/"
        }
    }, async({ request, commonApiUtils })=>{
    
        const token=await commonApiUtils.createToken();
        //let bookingUpdateResp = await request.put(`${apiPathData.booking_path}/${restfulBookerData.booking_id}`,{
        let bookingUpdateResp = await request.put(`${apiPathData.booking_path}/${currentBookingId ?? 1}`,{
            headers: {
                Cookie: `token=${token}`
            },
            data: restfulBookerData.update_booking
        });
    
        const bookingUpdateJsonResp=await bookingUpdateResp.json();
        console.log(bookingUpdateJsonResp);
    
        expect(bookingUpdateResp.status()).toBe(200);
        expect(bookingUpdateResp).not.toBeNull();
        expect(bookingUpdateJsonResp).toMatchObject(restfulBookerData.update_booking);
    
    })

    test("Partial update for the booking id using PATCH API", {
        tag: ['@API', '@QA', '@UAT'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/5/"
        }
    }, async({ request, commonApiUtils})=>{

        const token=await commonApiUtils.createToken();

        const bookingPatchResp =await request.patch(`${apiPathData.booking_path}/${currentBookingId ?? 1}`,{
            headers: {
                Cookie: `token=${token}`
            },
            data: restfulBookerData.patch_update_booking
        });

        const bookingPatchJsonResp=await bookingPatchResp.json();
        console.log(bookingPatchJsonResp);

        expect(bookingPatchResp.status()).toBe(200);
        expect(bookingPatchJsonResp).not.toBeNull();
        //expect(bookingPatchJsonResp).toMatchObject(restfulBookerData.update_booking);

        expect(bookingPatchJsonResp.firstname).toMatch(restfulBookerData.patch_update_booking.firstname);
        expect(bookingPatchJsonResp.lastname).toMatch(restfulBookerData.patch_update_booking.lastname);

    })

    test("Delete the booking id using Delete API", {
        tag: ['@API', '@QA', '@UAT'],
        annotation: {
            type: "Test case link",
            description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/6/"
        }
    },async({ request, commonApiUtils})=>{

        const token=await commonApiUtils.createToken();

        const deleteBookingResp=await request.delete(`${apiPathData.booking_path}/${currentBookingId ?? 2}`,{
            headers: {
                Cookie: `token=${token}`
            }
        })

        expect(deleteBookingResp.status()).toBe(201);
        expect(deleteBookingResp.statusText()).toBe('Created');
        expect(deleteBookingResp).not.toBeNull();
        //console.log(deleteBookingResp);

        const getBookingResp=await request.get(`${apiPathData.booking_path}/${currentBookingId ?? 2}`);
        expect(getBookingResp.status()).toBe(404);
    })

})
// test("API Testing", async({request})=>{
//     //const bookingIds=await request.get("https://restful-booker.herokuapp.com/booking");
//     const bookingIds=await request.get("booking");
//     console.log(await bookingIds.json());
// })

// test("API Testing 2", async({ request })=>{
    
//     const bookingDetails=await request.get("booking/1");
//     console.log(await bookingDetails.json());
//     console.log(bookingDetails.status());
// })

//test.describe.configure({ mode: 'serial'});


// test("Verify that the user is able to fetch the all booking ids using GET API", { 
//     tag: ['@API', '@QA','@UAT'],
//     annotation: {
//         type: "API Test Case",
//         description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/1/"
//     }
// }, async({ request })=>{

//     let bookingIdsResp: any;
    
//     await test.step("Get the API Response for a booking request", async()=>{
//         bookingIdsResp=await request.get(apiPathData.booking_path);
//         const bookingIdsJsonResp=await bookingIdsResp.json();
//         console.log(bookingIdsJsonResp);
//     })

//     await test.step("Verify the status code for the booking response", async()=>{
//         expect(bookingIdsResp.status()).toBe(200);
//     })

//     await test.step("Verify the Status Text code for the booking response", async()=>{
//         expect(bookingIdsResp.statusText()).toBe("OK");
//         //expect(bookingIdsResp.ok()).toBeTruthy();
//     })

//     await test.step("Verify the response is not null", async()=>{
//         expect(bookingIdsResp).not.toBeNull();
//     })

//     await test.step("Verify the header content-type for the response", async()=>{
//         expect(bookingIdsResp.headers()['content-type']).toBe(restfulBookerData.content_type);
//         //expect(bookingIdsResp.headers()['server']).toBe('Heroku');
//     })

// })

// test("Verify that the user is able to fetch the booking details for a booking id using GET API", {
//     tag: ["@API", "@QA", "@UAT"],
//     annotation: {
//         type: "API Test Case Link",
//         description: "https://dev.azure.com/rajaprasat21/rajaprasat21/workitems/api/2/"
//     }
// },async({request})=>{

//     let bookingResp: any;

//     await test.step("Get the Booking details for booking Id", async()=>{
//         bookingResp=await request.get(`${apiPathData.booking_path}/${restfulBookerData.booking_id}`);
//         const bookingJsonResp=await bookingResp.json();
//         console.log(bookingJsonResp);
//     })

//     await test.step("Verify the status code for the response", async()=>{
//         expect(bookingResp.status()).toBe(200);
//     })

//     await test.step("Verify the Status Text code for the response", async()=>{
//         expect(bookingResp.statusText()).toBe("OK");
//         //expect(bookingIdsResp.ok()).toBeTruthy();
//     })

//     await test.step("Verify the response is not null", async()=>{
//         expect(bookingResp).not.toBeNull();
//     })

//     await test.step("Verify the first name is not null for the response", async()=>{
//         expect(bookingResp.firstname).not.toBeNull();
//     })

// })
