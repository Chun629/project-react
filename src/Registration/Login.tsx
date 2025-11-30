    import { Box,TextField,Button, Typography , Paper, Alert, Link } from "@mui/material";
    import React, {useState} from "react";
import { Links, NavLink } from "react-router-dom";

    const Login: React.FC = () => {
        const [email,setEmail] = useState("");
        const [password,setPassword] = useState("");
        const [error,setError] = useState("");
        const [success,setSuccess] = useState(false);

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();


            //Reset
            setError("");
            setSuccess(false);

            //Validation Part
            if(!email && !password ){
                setError("Email and Password required!")
                console.log("Email and Password required!")
                return;
            }
             if(!email){
                setError("Email required!")
                console.log("Email required!")
                return;              
            }
             if(!password ){
                setError("Password required!")
                console.log("Password required!")
                return;
            }

            //Email format check 
            const emailChecking = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailChecking.test(email)){
                setError("Please Enter a valid email address!")
                return;
            }
            const passwordChecking = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@!$%^&*./])[A-Za-z\d@!$%^&*./]{8,20}$/
            if (!passwordChecking.test(password)){
                setError("Please Enter a valid password!")
                return;
            }

            console.log("Email:",email);
            console.log("Password:",password);
            setSuccess(true);
        };

    return(
        <Box sx={{height:"100vh",display:"flex",justifyContent:"center",alignItems:"center"}}>
        <Paper elevation={4}
        sx={{width:380, p:4,borderRadius:3,textAlign:"center"}}>
        <Typography variant="h5" sx={{
            mb:3,fontWeight:"bold"
        }}>
            Login
        </Typography>
        {error && <Alert severity="error" sx={{mb:2}}>{error}</Alert>}
        {success && <Alert severity="success" sx={{mb:2}}>Login Successfully!</Alert>}

        <form onSubmit={handleSubmit}>
            <TextField 
            fullWidth
            label="Email"
            type="email"
            sx={{mb:2}}
            value={email}
            onChange = {e => setEmail(e.target.value)}/>

            <TextField 
            fullWidth
            label="Password"
            type="password"
            sx={{mb:2}}
            value={password}
            onChange = {e => setPassword(e.target.value)}/>
            
            <Button type="submit" variant="contained"
            sx ={{py:1.2,fontWeight: "bold"}}>
                Sign In
            </Button>


        </form>
                <Typography>
                Don't have an Account? Sign Up Here! {""}
                <NavLink to="/Registration/Register">
                Register
                </NavLink>
            </Typography>
        </Paper>

        </Box>

    );
    };
    export default Login;