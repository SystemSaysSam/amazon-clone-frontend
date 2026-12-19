await fetch('https://amazon-clone-backend-0ki9.onrender.com/orderspage',{
            method:"POST",
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(newOrder)

        })