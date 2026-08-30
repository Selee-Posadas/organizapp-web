import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { Mail, Lock, UserPlus, CircleUserRound } from "lucide-react";
import { toast } from "sonner";

import { useAuthStore } from "@/auth/store/auth.store";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BrutalInput } from "@/components/custom/BrutalInput";
import { useQueryClient } from "@tanstack/react-query";

export const LoginPage = () => {
  const navigate = useNavigate();

  const queryClient = useQueryClient();

  const { login } = useAuthStore();
  const [isPosting, setIsPosting] = useState(false);

const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
  event.preventDefault();
  
  const formData = new FormData(event.currentTarget);
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    toast.error("Por favor, completa todos los campos.");
    return;
  }

  setIsPosting(true);

  try {
    const success = await login(email, password);

    if (success) {
      queryClient.clear();
      toast.success("¡Bienvenido! Redireccionando...");
      navigate("/");
    } else {
      toast.error("Correo y/o contraseña no válidos.");
    }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    toast.error("Error de conexión con la oficina central.");
  } finally {
    setIsPosting(false);
  }
};

  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-[8px_4px_0px_0px_rgba(0,0,0,1)] pb-2 px-6 pt-12">
        <CardHeader className="text-center flex flex-col items-center gap-2">
          <CircleUserRound
            size={48}
            className="text-brutal-text bg-accent-primary p-2.5 rounded-full border-3 border-brutal-border"
          />
          <CardTitle className="mt-1 text-3xl">Bienvenido</CardTitle>
          <CardDescription className="font-technical text-accent-danger text-lg uppercase tracking-wider">
            Life is better when you plan it!
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-2">
            <BrutalInput
              label="Email"
              name="email"
              placeholder="tunombre@email.com"
              type="email"
              icon={Mail}
              required
            />

            <BrutalInput
              label="Contraseña"
              name="password"
              placeholder="••••••••••••"
              type="password"
              icon={Lock}
              required
            />

            <Button
              type="submit"
              size="lg"
              variant="secondary"
              className="w-full mt-6"
              isLoading={isPosting}
            >
              Ingresar →
            </Button>
          </form>

          <div className="mt-8 text-center border-t-3 border-brutal-border pt-6">
            <p className="font-body text-brutal-text/80">
              ¿Nuevo en el planner?
            </p>
            <Link
              to="/auth/register"
              className="font-heading uppercase text-lg hover:underline inline-flex items-center gap-2 mt-2"
            >
              <UserPlus size={20} />
              Regístrate
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
