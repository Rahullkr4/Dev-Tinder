# DevTinder

- Created a Vite+React app
-Remove unnecessary code

# Deployment 
-signup on AWS
Launch instance 
ssh -i "devTinder-secret.pem" ubuntu@ec2-13-211-163-13.ap-southeast-2.compute.amazonaws.com

install the comaptible version for your project
git clone your project through https

Frontend
 -npm install->dependecies isntall
 - npm run build  
  - sudo apt update
   - sudo apt install nginx
    sudo systemctl start nginx
    sudo systemctl enable nginx
    copy code from dist folder to nginx http server to /var/www/html/

  copied->   sudo scp -r dist/* /var/www/ht
ml/
you have to enable port 80 to make this work on oyur instance 


- Backend
 -update DB password
  -allowed ec2 instance public ip to connect on mongodb service
  -install pm2 
  -npm install pm2 -g
  -pm2 start npm -- start
  pm2 logs
  pm2 list
  pm2 flush <name>
  pm2 stop <name>
  pm2 delete <name>
   -pm2 start npm --name devtinderbackend -- run start


Frontend = http://13.211.163.13/
Backend = http://13.211.163.13:7777/

 sudo nano /etc/ngnix/sites-available/default
    -nginx config  below
    location /api {
        proxy_pass http://localhost:7777;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

-  restart nginx
-sudo systemctl restart nginx

-modify the base_url in frontend project to "/api"
