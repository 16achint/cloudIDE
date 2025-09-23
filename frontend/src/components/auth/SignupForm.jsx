import { useState, useContext } from "react";
import Input from "../common/Input";
import Button from "../common/Button";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../../context/useContext";

export default function SignupForm() {
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
    });
    const { user, setUser } = useContext(userDataContext);
    const navigate = useNavigate()
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("new data", formData);
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/register`, formData);
        console.log("response", response);
        if (response.status === 200) {
            const data = response.data;
            setUser(data);
            localStorage.setItem("token", data.token)
            navigate("/");
        }
        setFormData({
            username: "",
            email: "",
            password: "",
        })
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                label="username"
                type="text"
                name="username"
                value={formData.name}
                onChange={handleChange}
                placeholder="John Doe"
                required
            />
            <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
            />
            <Input
                label="Password"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="********"
                required
            />
            <Button type="submit" className="w-full mt-4">
                Sign Up
            </Button>
        </form>
    );
}
