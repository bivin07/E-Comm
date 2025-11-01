// src/pages/AuthPage.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../redux/reducers/authSlice";
import Button from "../Components/Button";
import Input from "../Components/Input";

export default function AuthPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user,  loading, error } = useSelector((state) => state.auth);

  const [activeTab, setActiveTab] = useState("login");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });


  const [localError, setLocalError] = useState(null);


useEffect(() => {
  if (user?.role) {
    if (user.role === "admin") navigate("/admin/categories");
    else if (user.role === "seller") navigate("/seller/products");
    else navigate("/dashboard");
  }
}, [user, navigate]);



  // useEffect(() => {
  //   if (user?.role) {
  //     if (user.role === "admin") navigate("/adminDashboard");
  //     else if (user.role === "seller") navigate("/sellerDashboard");
  //     else navigate("/dashboard");
  //   }
  // }, [user, navigate]);


const handlechange=(e)=>{

setForm({...form,[e.target.name]:e.target.value})

}



  const handleLogin = async (e) => {
    e.preventDefault();
    setLocalError(null);

    if (!form.email || !form.password)
      return setLocalError("Please enter both email and password");

    try {
      await dispatch(loginUser({ email: form.email, password: form.password })).unwrap();
      
    
    } catch (err) {
      setLocalError(err || "Login failed");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLocalError(null);


    if (!form.name || !form.email || !form.password)
      return setLocalError("Please fill all fields");

    try {
      await dispatch(
      registerUser({
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role,
        })
      ).unwrap();

      // Automatically switch to login after successful register
      setActiveTab("login");
      alert("registration sucessfull");
    } catch (err) {
      setLocalError(err || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8">
        {/* Tabs */}
         <div className="flex mb-6 border-b">
          {["login", "register"].map((tab) => (
            <Button
              key={tab}
              variant="tab"
              isActive={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className="w-1/2"
            >
              {tab === "login" ? "Login" : "Register"}
            </Button>
          ))}
        </div>



        {activeTab === "login" ? (
          // ---------- LOGIN FORM ----------
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Input
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={handlechange}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <Input
                label="Password"
                name="password"
                type="password"
                value={form.password}
                  onChange={handlechange}
                placeholder="******"
              />
            </div>

            {(localError || error) && (
              <p className="text-red-600 text-sm">{localError || error}</p>
            )}

     

            <Button type="submit" disabled={loading} variant="primary">
              {loading ? "Logging in" : "Login"}
            </Button>
          </form>
        ) : (
          // ---------- REGISTER FORM ----------
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <Input
                label="Full Name"
                type="name"
                name="name"
                value={form.name}
        onChange={handlechange}
                placeholder="John Doe"
              />
            </div>

            <div>
              <Input
              name="email"
                label="Email"
              
                type="email"
                value={form.email}
              onChange={handlechange}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <Input
                label="Password"
                name="password"
                type="password"
                value={form.password}
                  onChange={handlechange}
                placeholder="*****"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Role</label>
              <select
              name="role"
                value={form.role}
                  onChange={handlechange}
                className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-300 focus:outline-none"
              >
                <option value="user">User</option>
                <option value="seller">Seller</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            {(localError || error) && (
              <p className="text-red-600 text-sm">{localError || error}</p>
            )}

            <Button type="submit" disabled={loading} variant="primary">
              {loading ? "Logging in" : "Login"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
}
