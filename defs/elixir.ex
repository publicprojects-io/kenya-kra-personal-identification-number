# ==== kenya-kra-personal-identification-number
defp validate_compact(s) do
  cond do
    # Only digits and upper-case letters may appear.
    not is_upper_alnum(s) ->
      {:error, :characters}

    # A KRA PIN is exactly eleven characters.
    byte_size(s) != 11 ->
      {:error, :length}

    # Position 0 is A (individual) or P (entity), positions 1-9 digits and position 10 a
    # letter; anything else is Structure.
    :binary.at(s, 0) in [?A, ?P] and is_digits(binary_part(s, 1, 9)) and
        :binary.at(s, 10) in ?A..?Z ->
      :ok

    true ->
      {:error, :structure}
  end
end
# TESTS
test "covers worked cases" do
  expect("A12345678Z", :length)
  expect("B123456789Z", :structure)
  expect("A1234567890", :structure)
  expect("P051234567Q", :ok)
end
