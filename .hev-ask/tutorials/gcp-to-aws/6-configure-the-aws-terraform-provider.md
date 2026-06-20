---
id: "tutorials/gcp-to-aws#6-configure-the-aws-terraform-provider"
title: "Google to AWS Federation"
heading: "6. Configure the AWS Terraform provider"
group: "Tutorials"
order: 2645
url: "/docs/tutorials/gcp-to-aws#6-configure-the-aws-terraform-provider"
anchor: "6-configure-the-aws-terraform-provider"
terms: ["configure","terraform","provider","workspace","template","assume","role","identity","pointing","token","file","control","plane","equivalent","command","validate","troubleshoot","enter","here","copy","console","123456789","arbitrary","value","logging","session","name","coder","define","location","home","navigate","block","below","assumerolewithwebidentity","rolearn","sessionname","webidentitytokenfile","running","string"]
hash: "526d76d9667dadd3a846a5f3e96bca7b7959e7c3c696b08c1ed3c95159b022f7"
mode: "agent-primary"
facts: [{"kind":"code","literal":"provider \"aws\" {\n  assume_role_with_web_identity {\n    # enter role ARN here - copy from AWS console\n    role_arn = \"arn:aws:iam::123456789:role/gcp-to-aws\"\n    # arbitrary value for logging\n    session_name = \"coder-session\"\n    # define location of token file on control plane here\n    web_identity_token_file = \"/home/coder/.aws/gcp-identity-token\"\n  }\n}","chunkId":"tutorials/gcp-to-aws#6-configure-the-aws-terraform-provider"},{"kind":"code","literal":"aws sts assume-role-with-web-identity \\\n  --role-arn arn:aws:iam::123456789:role/gcp-to-aws \\\n  --role-session-name coder-session \\\n  --web-identity-token xxx","chunkId":"tutorials/gcp-to-aws#6-configure-the-aws-terraform-provider"},{"kind":"code","literal":"aws","chunkId":"tutorials/gcp-to-aws#6-configure-the-aws-terraform-provider"}]
sources: [{"chunkId":"tutorials/gcp-to-aws#6-configure-the-aws-terraform-provider","url":"/docs/tutorials/gcp-to-aws#6-configure-the-aws-terraform-provider","anchor":"6-configure-the-aws-terraform-provider"}]
---

Configure the AWS Terraform provider in the EC2 workspace template to assume the role via web identity, pointing at the role ARN and the token file on the control plane; the equivalent AWS CLI assume-role command can be used to validate or troubleshoot.
