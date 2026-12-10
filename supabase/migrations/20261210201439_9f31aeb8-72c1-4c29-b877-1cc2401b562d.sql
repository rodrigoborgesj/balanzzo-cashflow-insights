ALTER FUNCTION public.get_subscription_plans() SECURITY INVOKER;
GRANT SELECT ON public.subscription_plans TO anon, authenticated;
ALTER POLICY "Authenticated users can view active subscription plans" ON public.subscription_plans TO anon, authenticated USING (active = true);