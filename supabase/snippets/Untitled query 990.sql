
CREATE POLICY "Users can insert their own information"
ON public.users
FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = id);
