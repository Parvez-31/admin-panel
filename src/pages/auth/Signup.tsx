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
import { useNavigate } from "react-router-dom";
import DynamicInputs from "../../components/DynamicInputs";
import { signupInputsFields } from "../../services/json/input-fields/login.inputs";
import { signupSchema } from "../../services/validation/signup.validation";
import type { SignupFormType } from "../../types/type/signup.form.type";

const Signup = () => {
  const {
    control,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignupFormType>({
    resolver: yupResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const navigate = useNavigate();

  const onSubmit = (data: SignupFormType) => {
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
              Signup
            </Typography>
            <Box
              component="form"
              onSubmit={handleSubmit(onSubmit)}
              sx={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              {signupInputsFields?.map((field) => (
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
                Already have an account?
                <span
                  onClick={() => navigate("/")}
                  className="text-blue-400 cursor-pointer"
                >
                  Login
                </span>
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </>
  );
};

export default Signup;
