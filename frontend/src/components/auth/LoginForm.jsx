import { useState } from "react";
import Input from "../common/Input";
import Button from "../common/Button";
import { useContext } from "react";
import axios from "axios";
import { userDataContext } from "../../context/useContext";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
    const [form, setForm] = useState({ email: "", password: "" });
    const { user, setUser } = useContext(userDataContext);
    const navigate = useNavigate();


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("form", form)
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/users/login`, form)
        if (response.status === 200) {
            const data = response.data;
            setUser(data.user);
            localStorage.setItem("token", data.token);
            navigate("/");
        }

        setForm({ email: "", password: "" })
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Input
                label="Email"
                type="email"
                name="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
            />
            <Input
                label="Password"
                type="password"
                name="password"
                placeholder="••••••••"
                value={form.password}
                onChange={handleChange}
            />
            <Button type="submit" variant="primary" className="w-full">
                Login In
            </Button>
        </form>
    );
}
