// The README's code examples, run as tests so that the README cannot drift from the code.
// Generated from the same snippets as the README.
using System.Linq;
using Xunit;

namespace PublicProjects.Tests;

public class KenyaKraPersonalIdentificationNumberReadmeTests
{
    /// <summary>README: 1. Validate what the user typed</summary>
    [Fact]
    public void Tutorial1()
    {
        var typed = "A123456789Z";
        if (KenyaKraPersonalIdentificationNumber.Validate(typed) is null)
        {
            // Accept the value.
        }
        Assert.True(KenyaKraPersonalIdentificationNumber.IsValid(typed));
    }

    /// <summary>README: 2. Tell the user what is wrong</summary>
    [Fact]
    public void Tutorial2()
    {
        static string Message(KenyaKraPersonalIdentificationNumberError error) => error switch
        {
                KenyaKraPersonalIdentificationNumberError.Characters => "This number contains characters that are not allowed.",
                KenyaKraPersonalIdentificationNumberError.Length => "This number has the wrong number of characters.",
                KenyaKraPersonalIdentificationNumberError.Checksum => "This number looks mistyped: its check digit does not match.",
                KenyaKraPersonalIdentificationNumberError.Date => "The date of birth in this number is not a real date.",
                KenyaKraPersonalIdentificationNumberError.Structure => "This number does not follow the issuing rules.",
            _ => "This number is not valid.",
        };

        var error = KenyaKraPersonalIdentificationNumber.Validate("\u00a7123456789Z");
        Assert.Equal("This number contains characters that are not allowed.", error is { } e ? Message(e) : "");
    }

    /// <summary>README: 3. Keep the validated value</summary>
    [Fact]
    public void Tutorial3()
    {
        static string Record(KenyaKraPersonalIdentificationNumber id) => $"stored {id.Value.Length} characters";

        var id = KenyaKraPersonalIdentificationNumber.Parse("A123456789Z");
        Assert.Equal("A123456789Z", id.Value);
        Assert.Equal("stored 11 characters", Record(id));
    }

    /// <summary>README: 4. Normalize before storing</summary>
    [Fact]
    public void Tutorial4()
    {
        Assert.Equal("A123456789Z", KenyaKraPersonalIdentificationNumber.Compact("A123456789Z"));
    }

    /// <summary>README: 5. Check many values at once</summary>
    [Fact]
    public void Tutorial5()
    {
        string[] inputs = ["A123456789Z", "\u00a7123456789Z", ""];
        var accepted = inputs.Where(KenyaKraPersonalIdentificationNumber.IsValid).ToArray();
        Assert.Equal(new[] { "A123456789Z" }, accepted);

        var problems = inputs.Select(KenyaKraPersonalIdentificationNumber.Validate).Where(error => error is not null).ToArray();
        Assert.Equal(2, problems.Length);
    }

    /// <summary>README: 6. Catch an invalid value</summary>
    [Fact]
    public void Tutorial6()
    {
        var thrown = Assert.Throws<KenyaKraPersonalIdentificationNumberException>(() => KenyaKraPersonalIdentificationNumber.Parse("\u00a7123456789Z"));
        Assert.Equal(KenyaKraPersonalIdentificationNumberError.Characters, thrown.Error);
        Assert.False(KenyaKraPersonalIdentificationNumber.TryParse("\u00a7123456789Z", out _));
    }
}
