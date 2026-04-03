import { object, string, ref, number } from "yup";
import { useFormik } from "formik";
import { useState } from "react";
import Styles from "./home.module.css";
import { useNavigate } from "react-router-dom";
import Dashboard from "../Dashboard/Dashboard";
import Home2 from "./Home2";
export default function Home() {
    const [submitted, setSubmitted] = useState(false);
    const [data,setdata] = useState("");
    const navigate=useNavigate();
    const validationSchema = object({
        name: string().required("name is required"),
        email: string().email().required("email is required"),
        age: number().required("age is required"),
        password: string().required("password required"),
        confirmpassword: string().required("required").oneOf([ref("password")], "passwords must be match"),
    });
    const formik = useFormik({
        initialValues: {
            name: '',
            email: '',
            password: '',
            confirmpassword: ''
        },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            setSubmitted(true);
            <Dashboard props={values}></Dashboard>
            resetForm();
           navigate("/Home2");
            
        }
    })
    return (
        
        <div className={Styles.container}>
            <form onSubmit={formik.handleSubmit} className={Styles.formcontainer}>
                <label>name</label>
                <input name="name" value={formik.values.name}
                    onChange={formik.handleChange} />
                {formik.touched.name && formik.errors.name && (<p style={{ color: "red" }}>{formik.errors.name}</p>)}
                <label>Email</label>
                <input
                    type="text" name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.email && formik.errors.email && (
                    <p style={{ color: "red" }}>{formik.errors.email}</p>
                )}
                <label>Age</label>
                <input
                    type="number" name="age"
                    value={formik.values.age}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.age && formik.errors.age && (
                    <p style={{ color: "red" }}>{formik.errors.email}</p>
                )}
                <label>Password</label>
                <input
                    type="password" name="password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.password && formik.errors.password && (
                    <p style={{ color: "red" }}>{formik.errors.password}</p>
                )}

                <label>Confirm Password</label>
                <input
                    type="password" name="confirmpassword"
                    value={formik.values.confirmpassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />
                {formik.touched.confirmpassword && formik.errors.confirmpassword && (
                    <p style={{ color: "red" }}>{formik.errors.confirmpassword}</p>
                )}
               
                
                {/* <label><input type="checkbox"  /> Terms&conditions</label> */}

               <button type="submit">Next</button>

            </form>
        </div>


    )
}