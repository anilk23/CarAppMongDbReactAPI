FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
USER $APP_UID
WORKDIR /app
EXPOSE 6767

ENV ASPNETCORE_URLS="http://+:6767"

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src
COPY ["CarApi/CarApi.csproj", "CarApi/"]
COPY ["CarMongoDAL/CarMongoDAL.csproj", "CarMongoDAL/"]
RUN dotnet restore "CarApi/CarApi.csproj"
COPY . .
WORKDIR "/src/CarApi"
RUN dotnet build "./CarApi.csproj" -c $BUILD_CONFIGURATION -o /app/build

FROM build AS publish
ARG BUILD_CONFIGURATION=Release
RUN dotnet publish "./CarApi.csproj" -c $BUILD_CONFIGURATION -o /app/publish /p:UseAppHost=false

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "CarApi.dll"]
