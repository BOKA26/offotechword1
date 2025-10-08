-- Drop existing restrictive policies
DROP POLICY IF EXISTS "Anyone can submit contact requests" ON public.contact_requests;
DROP POLICY IF EXISTS "Users can view all contact requests" ON public.contact_requests;

-- Create new permissive policies
CREATE POLICY "Anyone can submit contact requests"
ON public.contact_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

CREATE POLICY "Anyone can view contact requests"
ON public.contact_requests
FOR SELECT
TO anon, authenticated
USING (true);

CREATE POLICY "Anyone can update contact requests"
ON public.contact_requests
FOR UPDATE
TO anon, authenticated
USING (true)
WITH CHECK (true);

CREATE POLICY "Anyone can delete contact requests"
ON public.contact_requests
FOR DELETE
TO anon, authenticated
USING (true);