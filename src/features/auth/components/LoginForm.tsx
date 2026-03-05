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
import { useLogin } from "../api/useLogin";
import { loginSchema, type LoginFormData } from "../schemas";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const loginMutation = useLogin();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(values: LoginFormData) {
    loginMutation.mutate(values);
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
          Login
        </h2>
        <p className="text-brand-neutral-700 text-md">
          Sign in to manage your library account.
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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

          <Button
            type="submit"
            className="w-full rounded-full h-11"
            disabled={loginMutation.isPending}
          >
            {loginMutation.isPending ? (
              <Spinner className="w-4 h-4 mr-2" />
            ) : null}
            Login
          </Button>

          <p className="text-center text-sm text-foreground">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-primary hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </Form>
    </div>
  );
}
