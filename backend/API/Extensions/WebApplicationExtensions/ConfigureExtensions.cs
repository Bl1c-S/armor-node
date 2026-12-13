using Microsoft.AspNetCore.Hosting.Server.Features;
using Serilog;

namespace API.Extensions.WebApplicationExtensions;

public static class ConfigureExtensions
{
    extension(WebApplication app)
    {
        public void ConfigureDevelopment()
        {
            var isSwaggerEnabled = app.Environment.IsDevelopment()
                || app.Configuration.GetValue<bool>("EnableSwagger")
                || string.Equals(Environment.GetEnvironmentVariable("ENABLE_SWAGGER"), "true", StringComparison.OrdinalIgnoreCase);

            if (!isSwaggerEnabled) return;

            app.MapOpenApi();
            app.UseSwaggerUI(options =>
            {
                options.SwaggerEndpoint("/openapi/v1.json", "v1");
                options.RoutePrefix = "swagger";
            });
        }

        public void ApplicationStarted()
        {
            app.Lifetime.ApplicationStarted.Register(app.PrintAddresses);
            Log.Information("Application started");
        }

        private void PrintAddresses()
        {
            var addressFeature = app.GetAddressFeature();
            if (addressFeature == null || addressFeature.Addresses.Count == 0) return;
            
            var address = addressFeature.Addresses.First().LocalHostReplace();
            var isSwaggerEnabled = app.Environment.IsDevelopment()
                || app.Configuration.GetValue<bool>("EnableSwagger")
                || string.Equals(Environment.GetEnvironmentVariable("ENABLE_SWAGGER"), "true", StringComparison.OrdinalIgnoreCase);

            PrintHelloLog(address, isSwaggerEnabled);
        }

        private IServerAddressesFeature? GetAddressFeature()
        {
            var server = app.Services.GetRequiredService<Microsoft.AspNetCore.Hosting.Server.IServer>();
            return server.Features.Get<IServerAddressesFeature>();
        }
    }

    private static string LocalHostReplace(this string address)
    {
        return address
            .Replace("[::]", "localhost")
            .Replace("0.0.0.0", "localhost");
    }

    private static void PrintHelloLog(string address, bool isSwaggerEnabled)
    {
        Console.WriteLine();
        Console.ForegroundColor = ConsoleColor.Green;
        Console.WriteLine("  🚀 The server has started successfully!");
        Console.ResetColor();

        Console.WriteLine($"  🌐 ArmorNode API: {address}");
        if (isSwaggerEnabled)
        {
            Console.WriteLine($"  📚 Swagger UI:    {address}/swagger/index.html");
        }
        Console.WriteLine();
    }
}