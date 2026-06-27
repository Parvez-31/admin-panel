import { TextField } from "@mui/material";
import { Controller } from "react-hook-form";

type DynamicInputsPropsType = {
  name: string;
  label: string;
  placeholder: string;
  type: string;
  control: any;
  errors: any;
};

const DynamicInputs = ({
  name,
  control,
  label,
  placeholder,
  type = "text",
  errors,
}: DynamicInputsPropsType) => {
  const error = errors[name];
  const errorMessage = error?.message as string | undefined;
  return (
    <>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            label={label}
            placeholder={placeholder}
            type={type === "textarea" ? "text" : type}
            helperText={errorMessage}
            error={!!errorMessage}
          />
        )}
      />
    </>
  );
};

export default DynamicInputs;
