async function login() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log('user is able to login');
            resolve('API is working');
        }, 1000);
    });
}

async function UserDetails() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const status = false;

            if (status) {
                console.log('user details is fetched');
                resolve('API for user details is working');
            } else {
                reject('API is giving error');
            }
        }, 1000);
    });
}

async function main() {
    try {
        const loginResponse = await login();
        console.log('Login:', loginResponse);

        const userDetailsResponse = await UserDetails();
        console.log('Data:', userDetailsResponse);

    } catch (error) {
        console.log('Error:', error);
    }
}

main();