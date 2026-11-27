await fetch('https://amazon-clone-backend-4c6h.onrender.com/orderspage',{
            method:"POST",
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(newOrder)

        })