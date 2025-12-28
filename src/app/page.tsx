"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Heart } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { getCompatibility } from "./actions";
import { AnimatedHeart } from "@/components/animated-heart";
import { MeetingHearts } from "@/components/meeting-hearts";

const formSchema = z.object({
  name1: z.string().min(1, "Please enter your name."),
  name2: z.string().min(1, "Please enter your lover's name."),
});

type CompatibilityResult = {
  matchPercentage: number;
  analysis: string;
  insight: string;
};

export default function Home() {
  const [result, setResult] = useState<CompatibilityResult | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name1: "",
      name2: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true);
    setResult(null);

    const response = await getCompatibility(values);
    
    if (response.error) {
      toast({
        variant: "destructive",
        title: "Oh no! Something went wrong.",
        description: response.error,
      });
    } else if (response.data) {
      setResult(response.data);
    }
    
    setLoading(false);
  }

  function handleTryAgain() {
    setResult(null);
    form.reset();
  }

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 md:p-8">
      <div className="text-center mb-8">
        <h1 className="text-5xl md:text-6xl font-bold font-headline text-primary">
          Love Spark
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Discover the spark between you and your lover.
        </p>
      </div>

      <Card className="w-full max-w-md shadow-2xl shadow-primary/10">
        <CardHeader>
          <CardTitle className="text-center text-2xl font-headline">
            {result ? "Your Compatibility Score" : "Calculate Your Love"}
          </CardTitle>
          {!result && (
            <CardDescription className="text-center">
              Enter two names to see the magic.
            </CardDescription>
          )}
        </CardHeader>
        <CardContent>
          {loading && (
            <div className="flex flex-col items-center justify-center space-y-4 h-80">
              <MeetingHearts />
              <p className="text-muted-foreground">
                Calculating your spark...
              </p>
            </div>
          )}

          {!loading && !result && (
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-8"
              >
                <FormField
                  control={form.control}
                  name="name1"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex justify-center">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <FormField
                  control={form.control}
                  name="name2"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Lover's Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Lover's Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" size="lg">
                  <Heart className="mr-2 h-4 w-4" />
                  Match
                </Button>
              </form>
            </Form>
          )}

          {!loading && result && (
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <AnimatedHeart percentage={result.matchPercentage} />
              <p className="text-lg font-semibold text-muted-foreground font-headline mt-4">
                {result.insight}
              </p>
              <p className="text-sm text-muted-foreground px-4">
                {result.analysis}
              </p>
              <Button onClick={handleTryAgain} className="mt-4">
                <Heart className="mr-2 h-4 w-4" /> Try Another Match
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
