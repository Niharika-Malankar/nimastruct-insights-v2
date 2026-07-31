
CREATE POLICY "Authenticated can view inspection images"
ON storage.objects FOR SELECT TO authenticated
USING (bucket_id = 'inspection-images');

CREATE POLICY "Users can upload own inspection images"
ON storage.objects FOR INSERT TO authenticated
WITH CHECK (bucket_id = 'inspection-images' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can update own inspection images"
ON storage.objects FOR UPDATE TO authenticated
USING (bucket_id = 'inspection-images' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can delete own inspection images"
ON storage.objects FOR DELETE TO authenticated
USING (bucket_id = 'inspection-images' AND (storage.foldername(name))[1] = auth.uid()::text);
