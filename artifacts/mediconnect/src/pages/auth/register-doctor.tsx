import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Link, useLocation } from "wouter";
import { useRegisterDoctor } from "@workspace/api-client-react";
import { Button, Input, Card, PageTransition } from "@/components/ui-elements";
import { HeartPulse, CheckCircle2, AlertCircle } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  phone: z.string().min(10, "Phone is required"),
  registrationNumber: z.string().min(3, "Registration number required"),
  fatherName: z.string().min(2, "Father's name required for verification"),
  year: z.string().min(4, "Year of registration required"),
  stateCouncil: z.string().min(2, "State Medical Council required"),
});

type FormValues = z.infer<typeof schema>;

export default function RegisterDoctor() {
  const [successResult, setSuccessResult] = useState<any>(null);
  
  const form = useForm<FormValues>({ resolver: zodResolver(schema) });
  const registerMutation = useRegisterDoctor();

  const onSubmit = (data: FormValues) => {
    registerMutation.mutate({ data }, {
      onSuccess: (res) => {
        setSuccessResult(res);
      },
      onError: (err: any) => {
        form.setError("root", { message: err?.message || "Registration failed" });
      }
    });
  };

  if (successResult) {
    return (
      <PageTransition className="min-h-screen bg-secondary flex items-center justify-center p-4">
        <Card className="max-w-md w-full p-8 text-center">
          {successResult.nmcVerified ? (
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          ) : (
            <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8" />
            </div>
          )}
          
          <h2 className="text-2xl font-bold mb-2">Registration Complete</h2>
          <p className="text-muted-foreground mb-8">
            {successResult.message}
          </p>
          
          <div className="p-4 bg-muted rounded-xl text-left mb-8">
            <div className="text-sm font-medium">Status: <span className="font-bold uppercase">{successResult.verificationStatus}</span></div>
          </div>

          <Link href="/login">
            <Button className="w-full">Go to Login</Button>
          </Link>
        </Card>
      </PageTransition>
    );
  }

  return (
    <PageTransition className="min-h-screen bg-secondary flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="text-center mb-8">
          <HeartPulse className="w-10 h-10 text-primary mx-auto mb-4" />
          <h2 className="text-3xl font-display font-bold text-foreground">Doctor Registration</h2>
          <p className="mt-2 text-muted-foreground">Your details will be verified with the NMC Medical Register</p>
        </div>

        <Card className="p-8">
          <form className="space-y-6" onSubmit={form.handleSubmit(onSubmit)}>
            {form.formState.errors.root && (
              <div className="p-3 bg-destructive/10 text-destructive text-sm rounded-lg">
                {form.formState.errors.root.message}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-6">
                <h3 className="font-semibold text-lg border-b pb-2">Account Details</h3>
                <Input label="Full Name (as in records)" {...form.register("name")} error={form.formState.errors.name?.message} />
                <Input label="Email" type="email" {...form.register("email")} error={form.formState.errors.email?.message} />
                <Input label="Phone Number" type="tel" {...form.register("phone")} error={form.formState.errors.phone?.message} />
                <Input label="Password" type="password" {...form.register("password")} error={form.formState.errors.password?.message} />
              </div>

              <div className="space-y-6">
                <h3 className="font-semibold text-lg border-b pb-2">NMC Verification Details</h3>
                <Input label="Registration Number" placeholder="e.g. 146630" {...form.register("registrationNumber")} error={form.formState.errors.registrationNumber?.message} />
                <Input label="State Medical Council" placeholder="e.g. Tamil Nadu Medical Council" {...form.register("stateCouncil")} error={form.formState.errors.stateCouncil?.message} />
                <Input label="Year of Registration" placeholder="YYYY" {...form.register("year")} error={form.formState.errors.year?.message} />
                <Input label="Father's Name" {...form.register("fatherName")} error={form.formState.errors.fatherName?.message} />
              </div>
            </div>

            <Button type="submit" className="w-full mt-6" size="lg" isLoading={registerMutation.isPending}>
              Register & Verify with NMC
            </Button>
          </form>
          
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already registered? <Link href="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
          </p>
        </Card>
      </div>
    </PageTransition>
  );
}
