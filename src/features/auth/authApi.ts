// #API calls for auth
interface RegisterPayload{
    username : string;
    password : string;
}

interface LoginPayload{
    username : string;
    password : string;
}

interface AuthResponse{
    userId : string;
    token : string;
}

export const registerUser = async(data : RegisterPayload):Promise<AuthResponse> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve({userId : '123', token : 'token123'}), 1000);
    });
};

export const loginUser = async(data : LoginPayload):Promise<AuthResponse> => {
    return new Promise((resolve) => {
        setTimeout(() => resolve({userId : '123', token : 'token123'}), 1000);
    });
};