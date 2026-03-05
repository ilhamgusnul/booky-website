import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { BrandLogo } from "@/components/shared/BrandLogo";
import { useRegister } from "../api/useRegister";
import { registerSchema, type RegisterFormData } from "../schemas";

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const registerMutation = useRegister();

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(values: RegisterFormData) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword, ...data } = values;
    registerMutation.mutate(data);
  }

  return (
    <div className="w-full max-w-[400px] mx-auto p-6">
      <div className="mb-8">
        <BrandLogo
          isLink={false}
          className="gap-2 mb-6"
          imgClassName="w-8 h-8"
          textClassName="text-display-xs font-sans"
        />
        <h2 className="text-display-sm font-bold text-foreground mb-2">
          Register
        </h2>
        <p className="text-brand-neutral-700 text-md">
          Create your account to start borrowing books.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold">Name</FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    {...field}
                    className={
                      fieldState.error
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold">Email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    {...field}
                    className={
                      fieldState.error
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="phone"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold">
                  Nomor Handphone
                </FormLabel>
                <FormControl>
                  <Input
                    type="text"
                    {...field}
                    className={
                      fieldState.error
                        ? "border-destructive focus-visible:ring-destructive"
                        : ""
                    }
                  />
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold">
                  Password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      {...field}
                      className={
                        fieldState.error
                          ? "border-destructive focus-visible:ring-destructive pr-10"
                          : "pr-10"
                      }
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirmPassword"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel className="text-xs font-bold">
                  Confirm Password
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      {...field}
                      className={
                        fieldState.error
                          ? "border-destructive focus-visible:ring-destructive pr-10"
                          : "pr-10"
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </FormControl>
                <FormMessage className="text-xs text-destructive" />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full rounded-full h-11"
            disabled={registerMutation.isPending}
          >
            {registerMutation.isPending ? (
              <Spinner className="w-4 h-4 mr-2" />
            ) : null}
            Submit
          </Button>

          <p className="text-center text-sm text-foreground">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-primary hover:underline"
            >
              Log In
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
}
