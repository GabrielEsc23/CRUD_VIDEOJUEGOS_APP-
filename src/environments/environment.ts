// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = { 
  production: false, 
  // ⚠️ Cambiado de postgresql:// a https:// con la estructura correcta de la API de Supabase
  supabaseUrl: "https://sfahbnmdxhaiivjziiwl.supabase.co", 
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNmYWhibm1keGhhaWl2anppaXdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg4NzQ3OTAsImV4cCI6MjA5NDQ1MDc5MH0.IrOUyvKrRLJg-iwoLjGpfwzAC7LGY_DmWbYkMG7ICmk" 
};


/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
