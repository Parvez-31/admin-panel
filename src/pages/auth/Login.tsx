// import {
//   Box,
//   Button,
//   Card,
//   CardContent,
//   Container,
//   TextField,
//   Typography,
// } from "@mui/material";
// import type React from "react";
// import { useState, type ChangeEvent } from "react";
// type ErrorType = {
//   email?: string;
//   password?: string;
// };
// const Login = () => {
//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const [error, setError] = useState<ErrorType>({});

//   // handler fn
//   const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//     setError((prev) => ({
//       ...prev,
//       [name]: "",
//     }));
//   };

//   const validation = () => {
//     let errorMessage: Partial<{ email: string; password: string }> = {};
//     if (!formData.email) {
//       errorMessage.email = "Email is Required";
//     }
//     if (!formData.password) {
//       errorMessage.password = "password is Required";
//     }
//     setError(errorMessage);
//     return Object.keys(errorMessage).length === 0;
//   };

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (validation()) {
//       console.log("submitted", formData);
//     }
//     console.log("Error:", error);
//   };
//   return (
//     <Container
//       maxWidth="xl"
//       sx={{
//         display: "flex",
//         //flexDirection: "column",
//         justifyContent: "center",
//         alignItems: "center",
//         height: "100vh",
//       }}
//     >
//       <Card sx={{ maxWidth: "400px" }}>
//         <CardContent>
//           <Typography variant="h1" color="success">
//             Login
//           </Typography>
//           <Box
//             component="form"
//             onClick={handleSubmit}
//             sx={{ display: "flex", flexDirection: "column", gap: "10px" }}
//           >
//             <TextField
//               label="email"
//               placeholder="Enter email address"
//               type="email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               helperText={error.email}
//               error={!!error.email}
//             />
//             <TextField
//               label="password"
//               placeholder="Enter password"
//               type="password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               helperText={error.password}
//               error={!!error.password}
//             />
//             <Button type="submit" variant="contained">
//               Submit
//             </Button>
//           </Box>
//         </CardContent>
//       </Card>
//     </Container>
//   );
// };

// export default Login;

import { yupResolver } from "@hookform/resolvers/yup";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Typography,
} from "@mui/material";
import { useForm } from "react-hook-form";
import DynamicInputs from "../../components/DynamicInputs";
import { loginInputsFields } from "../../services/json/input-fields/login.inputs";
import { useNavigate } from "react-router-dom";
import { loginSchema } from "../../services/validation/login.validation";
import type { LoginFormType } from "../../types/type/login.form.type";

const Login = () => {
  const {
    control,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormType>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();

  const onSubmit = (data: LoginFormType) => {
    console.log("Form Data", data);
    reset();
  };
  return (
    <>
      <Container
        maxWidth="xl"
        sx={{
          display: "flex",
          //flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
        }}
      >
        <Card sx={{ maxWidth: "400px" }}>
          <CardContent>
            <Typography variant="h1" color="success">
              Login
            </Typography>
            <Box
              component="form"
              onSubmit={handleSubmit(onSubmit)}
              sx={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {loginInputsFields?.map((field) => (
                <DynamicInputs
                  key={field.label}
                  name={field.name}
                  label={field.label}
                  placeholder={field.placeholder}
                  type={field.type}
                  control={control}
                  errors={errors}
                />
              ))}
              {/* <Controller
                name="email"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="email"
                    placeholder="Enter email address"
                    type="email"
                    helperText={errors.email?.message}
                    error={!!errors.email}
                  />
                )}
              />

              <Controller
                name="password"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="password"
                    placeholder="Enter Password"
                    type="password"
                    helperText={errors.password?.message}
                    error={!!errors.password}
                  />
                )}
              /> */}

              <Button disabled={isSubmitting} type="submit" variant="contained">
                {isSubmitting ? "Submitting..." : "Submit"}
              </Button>
              <Typography>
                Create an Account?{" "}
                <span
                  onClick={() => navigate("/signup")}
                  className="text-blue-400 cursor-pointer"
                >
                  Signup
                </span>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </>
  );
};

export default Login;
